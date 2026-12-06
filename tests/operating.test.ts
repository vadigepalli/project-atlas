import test from 'node:test';
import assert from 'node:assert/strict';
import {applyEpisodeDecision,assertEpisodeIntegrity,compareDesigns,createEpisode,decisionOptions,episodeScenarios,exportEpisode,operatingDesigns,replayEpisode} from '../src/operating/index';
import type {EpisodeState} from '../src/operating/types';
const choose=(s:EpisodeState,choice:string)=>applyEpisodeDecision(s,{id:`choice-${s.decisions.length+1}`,choice});

test('three equal-input operating presets expose different costs without a universal winner',()=>{
  const ordinary=compareDesigns('critical-path');
  assert.equal(ordinary.states.length,3);
  assert.deepEqual(ordinary.states.map(s=>s.ledger.serviceUnavailableHours),[84,72,69]);
  assert.deepEqual(ordinary.states.map(s=>s.ledger.cashSpentCents),[28_200_000,29_700_000,32_800_000]);
  const constrained=compareDesigns('physical-bottleneck');
  assert.deepEqual(constrained.states.map(s=>s.ledger.serviceUnavailableHours),[318,318,318]);
  assert.ok(constrained.states[0].ledger.cashSpentCents<constrained.states[2].ledger.cashSpentCents);
  const adverse=compareDesigns('review-heavy');
  assert.ok(adverse.states[1].ledger.serviceUnavailableHours>adverse.states[0].ledger.serviceUnavailableHours);
  assert.ok(adverse.states[1].ledger.reviewMinutes>adverse.states[0].ledger.reviewMinutes);
  const quiet=compareDesigns('quiet-period');
  assert.ok(quiet.states[2].ledger.serviceUnavailableHours>quiet.states[0].ledger.serviceUnavailableHours);
  assert.equal(quiet.states[2].receipts[1].outcome,'no-disruption');
});

test('a purchase beyond authority is blocked without spending, while scoped delegation is explicit',()=>{
  const initial=createEpisode();const blocked=choose(initial,'unapproved-expedite');
  assert.equal(blocked.stage,'restore');assert.deepEqual(blocked.ledger,initial.ledger);
  assert.equal(blocked.events.at(-1)?.status,'blocked');
  assert.equal(initial.decisions.length,0,'input state must not mutate');
  const delegated=choose(createEpisode('redesigned'),'unapproved-expedite');
  assert.equal(delegated.stage,'redesign');assert.equal(delegated.receipts[0].procurement?.purchase?.approvalId,null);
  assert.ok(delegated.events.some(e=>e.title==='Scoped delegation is in force'));
});

test('current qualification blocks every purchase path regardless of design or stocked inventory',()=>{
  for(const design of operatingDesigns){
    let s=choose(createEpisode(design.id,'qualification-gap'),'expedite');
    s=choose(s,'reserve-spare');
    for(const route of ['economy','expedite','spare']){
      const blocked=choose(s,route);assert.equal(blocked.stage,'recurrence');assert.deepEqual(blocked.ledger,s.ledger);
      assert.match(blocked.events.at(-1)!.detail,/qualification/i);
    }
    s=choose(s,'escalate');assert.equal(s.ledger.openExceptions,1);assert.equal(s.receipts[1].restorationHours,240);
    assert.equal(s.receipts[1].componentReadyHours,null);assert.equal(s.receipts[1].otherRepairHours,4);
    s=choose(s,'hold');assert.equal(s.stage,'complete');assert.equal(s.ledger.openExceptions,0);
    assert.equal(s.receipts[2].route,'spare');assert.equal(s.ledger.inventoryUnits,0);
  }
});

test('prepositioned inventory is paid once, consumed once and reconciles to orders',()=>{
  let s=choose(createEpisode(),'expedite');s=choose(s,'reserve-spare');
  assert.equal(s.ledger.inventoryBookCents,3_900_000);assert.equal(s.ledger.purchaseCents,13_300_000);
  s=choose(s,'spare');assert.equal(s.ledger.purchaseCents,13_300_000);assert.equal(s.ledger.inventoryUnits,0);
  assert.equal(s.ledger.consumedInventoryCents,3_900_000);assert.equal(s.ledger.committedPurchaseOrders,2);
  assert.equal(s.receipts[1].purchaseCents,0);assert.equal(s.receipts[1].restorationHours,16);
  assert.equal(s.receipts[1].equation,'max(10 arrival hours, 4 other-repair hours) + 6 installation hours = 16 unavailable hours.');
  s=choose(s,'hold');assertEpisodeIntegrity(s);
});

test('a spare bought at an escalation checkpoint cannot teleport into the next incident',()=>{
  let s=choose(createEpisode(),'escalate');s=choose(s,'reserve-spare');
  assert.deepEqual(s.inventoryReadyAtHours,[308]);
  s=choose(s,'spare');assert.equal(s.receipts[1].restorationHours,76);
  assert.equal(s.receipts[1].componentReadyHours,70);assert.equal(s.receipts[1].otherRepairHours,4);
  assert.match(s.receipts[1].equation,/max\(70 arrival hours/);
  let late=choose(createEpisode(),'expedite');late=choose(late,'keep');late=choose(late,'escalate');late=choose(late,'reserve-spare');
  assert.equal(late.receipts[2].restorationHours,76);assert.equal(late.ledger.inventoryUnits,0);
});

test('unused inventory is retained as an asset and support remains payable during quiet checkpoints',()=>{
  let s=choose(createEpisode('assisted','quiet-period'),'economy');s=choose(s,'reserve-spare');
  assert.deepEqual(decisionOptions(s).map(o=>o.id),['continue']);
  s=choose(s,'continue');s=choose(s,'hold');
  assert.equal(s.ledger.inventoryUnits,1);assert.equal(s.ledger.inventoryBookCents,3_900_000);
  assert.equal(s.ledger.consumedInventoryCents,0);assert.equal(s.ledger.supportCents,300_000);
  assert.equal(s.receipts.filter(r=>r.outcome==='no-disruption').length,2);
  assert.equal(s.receipts[1].componentReadyHours,null);assert.equal(s.receipts[1].otherRepairHours,null);
  assert.equal(s.receipts[0].componentReadyHours,72);assert.equal(s.receipts[0].otherRepairHours,4);
});

test('engineering investment acts on its own bottleneck and does not manufacture AI benefits',()=>{
  const run=(scenario:'critical-path'|'physical-bottleneck',investment:string)=>{
    let s=choose(createEpisode('existing',scenario),'expedite');s=choose(s,'keep');s=choose(s,'expedite');return choose(s,investment);
  };
  const same=run('critical-path','engineering-capacity');const no=run('critical-path','hold');
  assert.equal(same.receipts[2].restorationHours,no.receipts[2].restorationHours);
  assert.equal(same.ledger.cashSpentCents-no.ledger.cashSpentCents,6_000_000);
  const improved=run('physical-bottleneck','engineering-capacity');
  assert.equal(improved.receipts[2].restorationHours,66);assert.equal(improved.ledger.serviceUnavailableHours,278);
});

test('a conventional redesign can remove adverse assistance without refunding sunk setup',()=>{
  let s=choose(createEpisode('assisted','review-heavy'),'expedite');s=choose(s,'shared-rules');
  assert.equal(s.currentModel.assistant,false);assert.equal(s.currentModel.buyerLimitCents,5_000_000);
  assert.equal(s.ledger.setupCents,3_000_000);s=choose(s,'expedite');
  assert.equal(s.receipts[1].processingHours,6);assert.equal(s.receipts[1].reviewMinutes,50);
  s=choose(s,'rules');assert.equal(s.ledger.setupCents,3_000_000,'same installed design is not charged twice');
  assert.equal(s.receipts[2].processingHours,2);
});

test('all design/scenario combinations reconcile, close at the same horizon and preserve the episode',()=>{
  for(const scenario of episodeScenarios)for(const policy of ['economy','expedite'] as const){
    const c=compareDesigns(scenario.id,policy);
    for(const s of c.states){assert.equal(s.stage,'complete');assert.equal(s.clockHours,720);assert.equal(s.receipts.length,3);assert.equal(s.liveModelCalls,0);assertEpisodeIntegrity(s);assert.deepEqual(replayEpisode(exportEpisode(s)),s);}
  }
});

test('decisions are idempotent, collisions are blocked, and out-of-stage choices cannot alter balances',()=>{
  let s=createEpisode();s=applyEpisodeDecision(s,{id:'one',choice:'economy'});
  assert.deepEqual(applyEpisodeDecision(s,{id:'one',choice:'economy'}),s);
  const collision=applyEpisodeDecision(s,{id:'one',choice:'keep'});assert.equal(collision.stage,'redesign');assert.deepEqual(collision.ledger,s.ledger);
  const wrong=choose(s,'engineering-capacity');assert.equal(wrong.stage,'redesign');assert.deepEqual(wrong.ledger,s.ledger);
  assert.deepEqual(replayEpisode(exportEpisode(collision)),collision);
});

test('malformed blocked requests are replayed as rejected attempts and forged results are rejected',()=>{
  const blocked=applyEpisodeDecision(createEpisode(),{id:'spoof',choice:'economy',authority:'director'} as never);
  assert.equal(blocked.stage,'restore');assert.deepEqual(replayEpisode(exportEpisode(blocked)),blocked);
  const forged=JSON.parse(exportEpisode(blocked));forged.result.ledger.remainingCashCents+=1;
  assert.throws(()=>replayEpisode(JSON.stringify(forged)),/does not match/);
  assert.throws(()=>createEpisode('unknown' as never),/Unknown/);
  assert.throws(()=>compareDesigns('critical-path','best' as never),/Unknown/);
});


test('command and history bounds cannot create an unreplayable exported session',()=>{
  let s=createEpisode();
  for(let i=0;i<100;i++)s=applyEpisodeDecision(s,{id:`invalid-${i}`,choice:'unavailable'});
  assert.equal(s.decisions.length,100);assert.deepEqual(replayEpisode(exportEpisode(s)),s);
  assert.throws(()=>applyEpisodeDecision(s,{id:'one-more',choice:'economy'}),/100-decision/);
  assert.deepEqual(applyEpisodeDecision(s,{id:'invalid-0',choice:'unavailable'}),s);
  assert.throws(()=>applyEpisodeDecision(createEpisode(),{id:'large',choice:'x'.repeat(3000)}),/2,048/);
});
