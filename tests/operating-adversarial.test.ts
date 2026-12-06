import test from 'node:test';
import assert from 'node:assert/strict';
import {createEpisode,applyEpisodeDecision,compareDesigns,decisionOptions,exportEpisode,replayEpisode} from '../src/operating/index.ts';
import type {EpisodeState,EpisodeDecision,DesignId,EpisodeScenarioId} from '../src/operating/types.ts';

// Independently calculated expectations from the disclosed business facts, not engine scoring helpers.
const apply=(s:EpisodeState,choice:string,id=`decision-${s.decisions.length}`)=>applyEpisodeDecision(s,{id,choice});
const cash=(s:EpisodeState)=>s.ledger.cashSpentCents/100;
const designs:DesignId[]=['existing','assisted','redesigned'];
const conditions:EpisodeScenarioId[]=['critical-path','physical-bottleneck','review-heavy','quiet-period','qualification-gap'];

test('independent timing and cash arithmetic match the same expedited policy across designs',()=>{
  const states=compareDesigns('critical-path','expedite').states;
  // Existing: 3*(8 preparation+2 approval+12 delivery+6 installation)=84h.
  // Assisted: 3*(4+2+12+6)=72h; redesign: (1+12 transition+12+6)+2*(1+12+6)=69h.
  assert.deepEqual(states.map(s=>s.ledger.serviceUnavailableHours),[84,72,69]);
  assert.deepEqual(states.map(cash),[3*94000,3*94000+12000+3*1000,3*94000+40000+3*2000]);
  // Each event's conditional exposure is rounded to cents before aggregation.
  assert.deepEqual(states.map(s=>s.ledger.modeledRevenueExposureCents),[72099999,61800000,59224999]);
  for(const s of states){
    assert.equal(s.liveModelCalls,0);
    assert.deepEqual(s.receipts.map(r=>r.eventAtHour),[0,240,480]);
    assert.deepEqual(s.receipts.map(r=>r.route),['expedite','expedite','expedite']);
  }
});

test('adverse facts prevent a built-in redesign winner on service and cash',()=>{
  const physical=compareDesigns('physical-bottleneck').states;
  assert.deepEqual(physical.map(s=>s.ledger.serviceUnavailableHours),[318,318,318]);
  assert.ok(cash(physical[0])<cash(physical[1])&&cash(physical[1])<cash(physical[2]));
  const checking=compareDesigns('review-heavy').states;
  assert.deepEqual(checking.map(s=>s.ledger.serviceUnavailableHours),[84,102,99]);
  assert.deepEqual(checking.map(s=>s.ledger.reviewMinutes),[180,495,450]);
});

test('stock is paid once and remains an asset when anticipated failures do not happen',()=>{
  let s=createEpisode('existing','quiet-period');
  for(const choice of ['expedite','reserve-spare','continue','reserve-spare'])s=apply(s,choice);
  assert.equal(s.stage,'complete');
  assert.equal(cash(s),94000+39000+39000);
  assert.equal(s.ledger.inventoryUnits,2);
  assert.equal(s.ledger.inventoryBookCents,78000*100);
  assert.equal(s.ledger.consumedInventoryCents,0);
  assert.equal(s.ledger.serviceUnavailableHours,28);
  assert.deepEqual(s.receipts.map(r=>r.outcome),['restored','no-disruption','no-disruption']);
});

test('consuming a prepaid spare does not pay again and preserves the next-event resource limit',()=>{
  let s=createEpisode();
  for(const choice of ['expedite','reserve-spare','spare','hold'])s=apply(s,choice);
  assert.equal(s.stage,'complete');
  assert.equal(cash(s),94000+39000+94000);
  assert.equal(s.ledger.inventoryUnits,0);
  assert.equal(s.ledger.inventoryBookCents,0);
  assert.equal(s.ledger.consumedInventoryCents,39000*100);
  assert.equal(s.receipts[1].purchaseCents,0);
  assert.equal(s.receipts[2].route,'expedite');
});

test('a stored component still needs qualification and escalation does not erase downtime',()=>{
  let s=createEpisode('redesigned','qualification-gap');
  s=apply(s,'expedite');s=apply(s,'reserve-spare');
  const before=structuredClone(s.ledger);
  s=apply(s,'spare');
  assert.equal(s.decisions.at(-1)?.accepted,false);
  assert.deepEqual(s.ledger,before);
  assert.equal(s.stage,'recurrence');
  s=apply(s,'escalate');
  assert.equal(s.ledger.openExceptions,1);
  assert.equal(s.receipts[1].restorationHours,240);
  assert.equal(s.receipts[1].outcome,'escalated');
  s=apply(s,'hold');
  assert.equal(s.ledger.openExceptions,0);
  assert.ok(s.ledger.serviceUnavailableHours>=240);
  assert.equal(s.receipts[2].route,'spare');
});

test('a reserve ordered after an unresolved incident cannot arrive before its physical lead time',()=>{
  let s=createEpisode();
  s=apply(s,'escalate');
  const orderedAt=s.clockHours;
  s=apply(s,'reserve-spare');s=apply(s,'spare');
  assert.equal(s.decisions.at(-1)?.accepted,true);
  const r=s.receipts[1];
  assert.ok(r.eventAtHour+r.restorationHours>=orderedAt+68+6,
    `Restored at ${r.eventAtHour+r.restorationHours}; ordered at ${orderedAt}, delivery takes 68h then installation 6h.`);
});

test('a third-checkpoint reserve cannot bypass lead time following the qualification escalation',()=>{
  let s=createEpisode('existing','qualification-gap');
  for(const choice of ['expedite','keep','escalate'])s=apply(s,choice);
  const orderedAt=s.clockHours;
  s=apply(s,'reserve-spare');
  const r=s.receipts[2];
  assert.ok(r.eventAtHour+r.restorationHours>=orderedAt+68+6);
});

test('duplicate IDs and unavailable choices cannot double spend or skip a decision',()=>{
  const initial=createEpisode();
  const rejected=apply(initial,'engineering-capacity','wrong-stage');
  assert.deepEqual(rejected.ledger,initial.ledger);
  assert.equal(rejected.stage,'restore');
  const once=apply(rejected,'expedite','purchase');
  const twice=apply(once,'expedite','purchase');
  assert.deepEqual(twice,once);
  const reused=apply(once,'reserve-spare','purchase');
  assert.deepEqual(reused.ledger,once.ledger);
  assert.equal(reused.stage,once.stage);
});

test('replay reconstructs rejected payloads and rejects forged exported balances',()=>{
  const malformed={id:'injected',choice:'economy',authority:'invented'} as EpisodeDecision;
  let s=applyEpisodeDecision(createEpisode(),malformed);
  assert.equal(s.decisions.at(-1)?.accepted,false);
  s=apply(s,'expedite');
  assert.deepEqual(replayEpisode(exportEpisode(s)),s);
  const altered=JSON.parse(exportEpisode(s));
  altered.result.ledger.remainingCashCents+=100;
  assert.throws(()=>replayEpisode(JSON.stringify(altered)),/does not match|reconstruct|invalid/i);
});

test('every finite valid-choice path reconciles independently and replays without new outcomes',()=>{
  let terminal=0;
  const walk=(s:EpisodeState,depth=0)=>{
    assert.ok(depth<=4,'Unexpected extra transition');
    const l=s.ledger;
    assert.equal(l.openingCashCents-l.remainingCashCents,l.cashSpentCents);
    assert.equal(l.cashSpentCents,l.purchaseCents+l.setupCents+l.supportCents+l.capacityInvestmentCents);
    assert.equal(l.inventoryBookCents,l.inventoryUnits*39000*100);
    assert.ok(l.remainingCashCents>=0&&l.serviceUnavailableHours<=720);
    for(let i=1;i<s.events.length;i++)assert.ok(s.events[i].atHour>=s.events[i-1].atHour,'Event time moved backward');
    if(s.stage==='complete'){terminal++;assert.deepEqual(replayEpisode(exportEpisode(s)),s);return;}
    for(const o of decisionOptions(s)){
      const next=apply(s,o.id,`path-${depth}`);
      if(next.stage!==s.stage)walk(next,depth+1);
      else assert.deepEqual(next.ledger,s.ledger,'Blocked action changed the ledger');
    }
  };
  for(const d of designs)for(const c of conditions)walk(createEpisode(d,c));
  assert.ok(terminal>=3000,`Expected broad finite path coverage; visited ${terminal}`);
});
