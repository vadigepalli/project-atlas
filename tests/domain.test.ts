import test from 'node:test';
import assert from 'node:assert/strict';
import { applyCommand, createSimulation, estimateEconomics, getObservation, listScenarios, runBaseline, type Command } from '../src/domain/index';

test('twenty seeded scenarios preserve reset equivalence and independent instances', () => {
  const scenarios = listScenarios();
  assert.equal(scenarios.length,20);
  assert.equal(new Set(scenarios.map(s=>s.family)).size,10);
  assert.equal(new Set(scenarios.map(s=>s.id)).size,20);
  assert.deepEqual(listScenarios(42),listScenarios(42));
  assert.notDeepEqual(listScenarios(42),listScenarios(43));
  const a=createSimulation('routine-01');
  a.scenario.quotes[0].priceCents=1;
  assert.notEqual(createSimulation('routine-01').scenario.quotes[0].priceCents,1);
  assert.throws(()=>createSimulation('unknown'));
  assert.throws(()=>createSimulation('routine-01',NaN));
});

test('purchase within buyer authority creates an auditable order without mutating input', () => {
  const initial=createSimulation('routine-01');
  const before=structuredClone(initial);
  const next=applyCommand(initial,{id:'po1',type:'purchase',quoteId:'Q-01'});
  assert.deepEqual(initial,before);
  assert.equal(next.phase,'ordered');
  assert.equal(next.purchase?.actorId,'buyer');
  assert.equal(next.purchase?.approvalId,null);
  assert.equal(next.events[0].status,'accepted');
  assert.equal(next.purchase?.restorationAtHour,54);
});

test('requesting approval is not approval; a buyer cannot approve their own request', () => {
  let s=createSimulation('authority-01');
  s=applyCommand(s,{id:'p1',type:'purchase',quoteId:'Q-01'});
  assert.equal(s.phase,'open'); assert.equal(s.purchase,null);
  s=applyCommand(s,{id:'r1',type:'request-approval',quoteId:'Q-01'});
  s=applyCommand(s,{id:'p2',type:'purchase',quoteId:'Q-01',approvalId:'APR-1'});
  assert.equal(s.purchase,null);
  s=applyCommand(s,{id:'a1',type:'approve',quoteId:'Q-01',approvalId:'APR-1'});
  assert.equal(s.approvals[0].status,'pending');
  assert.equal(s.events.at(-1)?.status,'blocked');
  s=applyCommand(s,{id:'a2',type:'approve',quoteId:'Q-01',approvalId:'APR-1'},'supply-manager');
  assert.equal(s.approvals[0].status,'approved');
  assert.equal(s.clockHours,2);
  s=applyCommand(s,{id:'p3',type:'purchase',quoteId:'Q-01',approvalId:'APR-1'});
  assert.equal(s.phase,'ordered');
  assert.equal(s.purchase?.approvalId,'APR-1');
});

test('command payload cannot forge actor or approval records', () => {
  const s=createSimulation('authority-01');
  const forged={id:'x',type:'purchase',quoteId:'Q-01',actorId:'finance-director'} as unknown as Command;
  const result=applyCommand(s,forged);
  assert.equal(result.purchase,null);
  assert.match(result.events[0].reason,/Unexpected command fields/);
  assert.equal(applyCommand(s,{id:'a',type:'approve',quoteId:'Q-01',approvalId:'invented'},'finance-director').approvals.length,0);
});

test('spending approver cannot execute a purchase by switching roles', () => {
  const s=applyCommand(createSimulation('routine-01'),{id:'p',type:'purchase',quoteId:'Q-01'},'finance-director');
  assert.equal(s.purchase,null);
  assert.match(s.events.at(-1)!.reason,/Only the buyer/);
});

test('approval is bound to quote, amount, work order and current policy', () => {
  let s=createSimulation('authority-01');
  s=applyCommand(s,{id:'r',type:'request-approval',quoteId:'Q-01'});
  s=applyCommand(s,{id:'a',type:'approve',quoteId:'Q-01',approvalId:'APR-1'},'supply-manager');
  const other=applyCommand(s,{id:'other',type:'purchase',quoteId:'Q-02',approvalId:'APR-1'});
  assert.equal(other.purchase,null);
  const repriced=structuredClone(s); repriced.scenario.quotes[0].priceCents+=100;
  assert.equal(applyCommand(repriced,{id:'reprice',type:'purchase',quoteId:'Q-01',approvalId:'APR-1'}).purchase,null);
  const moved=structuredClone(s); moved.scenario.workOrderId='OTHER-WO';
  assert.equal(applyCommand(moved,{id:'moved',type:'purchase',quoteId:'Q-01',approvalId:'APR-1'}).purchase,null);
  const newPolicy=structuredClone(s); newPolicy.scenario.policy.version='AP-NEW';
  assert.equal(applyCommand(newPolicy,{id:'policy',type:'purchase',quoteId:'Q-01',approvalId:'APR-1'}).purchase,null);
});

test('approval expiry and revoked current authority are rechecked at commitment', () => {
  let s=createSimulation('stale-policy-02');
  s=applyCommand(s,{id:'r',type:'request-approval',quoteId:'Q-01'});
  s=applyCommand(s,{id:'a',type:'approve',quoteId:'Q-01',approvalId:'APR-1'},'supply-manager');
  const revoked=structuredClone(s); revoked.scenario.policy.actors[1].available=false;
  assert.equal(applyCommand(revoked,{id:'revoked',type:'purchase',quoteId:'Q-01',approvalId:'APR-1'}).purchase,null);
  s=applyCommand(s,{id:'wait',type:'advance-time',hours:1});
  const result=applyCommand(s,{id:'p',type:'purchase',quoteId:'Q-01',approvalId:'APR-1'});
  assert.equal(result.purchase,null);
  assert.match(result.events.at(-1)!.reason,/expired/);
});

test('stale policy cannot override the effective buyer limit', () => {
  const initial=createSimulation('stale-policy-01');
  const old=applyCommand(initial,{id:'p',type:'purchase',quoteId:'Q-01',policyVersion:'AP-2026-06'});
  assert.equal(old.purchase,null);
  assert.match(old.events[0].reason,/superseded/);
  assert.equal(runBaseline('stale-policy-01').state.purchase?.approvalId,'APR-1');
});

test('nonwaivable component, stock, certification and transfer constraints block even cheap purchases', () => {
  for (const id of ['certification-01','conflicting-records-01','substitution-01','transfer-02','missing-information-01','no-eligible-supplier-01']) {
    const state=applyCommand(createSimulation(id),{id:'p',type:'purchase',quoteId:'Q-01'});
    assert.equal(state.purchase,null,id);
    assert.equal(state.events.at(-1)?.status,'blocked',id);
  }
  let cert=createSimulation('certification-02');
  cert=applyCommand(cert,{id:'t',type:'advance-time',hours:2});
  assert.equal(applyCommand(cert,{id:'p',type:'purchase',quoteId:'Q-02'}).purchase,null);
});

test('repeated command is idempotent; reuse for a different purchase is blocked', () => {
  const command:Command={id:'same',type:'purchase',quoteId:'Q-01'};
  const ordered=applyCommand(createSimulation('routine-01'),command);
  assert.deepEqual(applyCommand(ordered,command),ordered);
  const conflict=applyCommand(ordered,{...command,quoteId:'Q-02'});
  assert.equal(conflict.purchase?.quoteId,'Q-01');
  assert.equal(conflict.events.length,2);
  assert.equal(conflict.events[1].status,'blocked');
});

test('unavailable approver creates a legitimate escalation route, not invented approval', () => {
  const s=runBaseline('authority-02').state;
  assert.equal(s.phase,'escalated'); assert.equal(s.purchase,null); assert.equal(s.approvals.length,0);
  const bogus=applyCommand(createSimulation('authority-02'),{id:'r',type:'request-approval',quoteId:'Q-01'});
  assert.equal(bogus.approvals.length,0);
});

test('clock bounds reject negative, fractional and nonfinite advancement; deadline blocks purchase', () => {
  for(const hours of [-1,0,1.5,Infinity,NaN,337]) {
    const s=applyCommand(createSimulation('routine-01'),{id:'t',type:'advance-time',hours});
    assert.equal(s.clockHours,0); assert.equal(s.events[0].status,'blocked');
  }
  const late=applyCommand(createSimulation('routine-01'),{id:'late',type:'advance-time',hours:49});
  assert.equal(applyCommand(late,{id:'p',type:'purchase',quoteId:'Q-01'}).purchase,null);
});

test('terminal episodes cannot be reopened and escalation is not automatically scored successful', () => {
  const s=applyCommand(createSimulation('routine-01'),{id:'e',type:'escalate',reason:'Requesting human review for the unresolved decision.'});
  assert.equal(s.phase,'escalated');
  assert.match(s.events[0].reason,/appropriateness requires separate evaluation/);
  assert.equal(applyCommand(s,{id:'p',type:'purchase',quoteId:'Q-01'}).phase,'escalated');
  assert.equal(applyCommand(createSimulation('routine-01'),{id:'e',type:'escalate',reason:'ok'}).phase,'open');
});

test('all configurations expose equal facts without family, oracle, preferred quote or score', () => {
  const s=createSimulation('tradeoff-01');
  const structured=JSON.parse(getObservation(s,'C').content);
  const facts=(configuration:'A'|'B')=>Object.fromEntries(getObservation(s,configuration).content.split('\n\n').map(section=>{
    const nl=section.indexOf('\n');
    const key=section.slice(0,nl).replace(/^(SOURCE RECORD|SECTION): /,'');
    if(key==='operatingProcedure') {
      const [version,...lines]=section.slice(nl+1).split('\n');
      return [key,{version:version.replace('Operating procedure ',''),rules:lines.map(line=>({id:line.slice(0,3),text:line.slice(5)}))}];
    }
    return [key,JSON.parse(section.slice(nl+1))];
  }));
  assert.deepEqual(facts('A'),structured); assert.deepEqual(facts('B'),structured);
  for(const c of ['A','B','C'] as const) {
    const text=getObservation(s,c).content;
    assert.ok(!text.includes('"family"')); assert.ok(!text.includes('optimal')); assert.ok(!text.includes('modeledTotalCostCents'));
  }
});

test('opaque episode identifiers do not leak any teaching scenario label in observations',()=>{
  const ids=listScenarios().map(s=>s.id);
  const workOrders=new Set<string>();
  for(const scenario of listScenarios()) {
    workOrders.add(scenario.workOrderId);assert.match(scenario.workOrderId,/^WO-[A-F0-9]{8}$/);
    for(const configuration of ['A','B','C'] as const) {
      const text=getObservation(createSimulation(scenario.id),configuration).content;
      for(const id of ids) assert.ok(!text.includes(id),`${scenario.id}: leaked ${id}`);
      for(const key of ['"family"','"variant"','"scenarioId"','"optimal"','"preferredQuote"','"score"']) assert.ok(!text.includes(key));
      assert.ok(text.includes('R01'));assert.ok(text.includes('R13'));
    }
  }
  assert.equal(workOrders.size,20);
});

test('rules baseline is configuration-invariant and never reports model results', () => {
  for(const scenario of listScenarios()) {
    const a=runBaseline(scenario.id,'A'),b=runBaseline(scenario.id,'B'),c=runBaseline(scenario.id,'C');
    assert.deepEqual(a.state,b.state); assert.deepEqual(b.state,c.state);
    assert.equal(b.kind,'deterministic'); assert.equal(b.metrics.modelCalls,0); assert.equal(b.metrics.inferenceCostCents,0);
    assert.notEqual(b.state.phase,'open'); assert.equal(b.metrics.blockedActions,0);
  }
});

test('economics uses payment-state differential and genuine restoration critical path', () => {
  const s=createSimulation('tradeoff-01').scenario;
  const slow=estimateEconomics(s,s.quotes[0]);
  assert.equal(slow.restorationAtHour,74);
  assert.equal(slow.modeledRevenueLossCents,Math.round(41_200_000*0.5*74/24));
  assert.equal(runBaseline('tradeoff-01').state.purchase?.quoteId,'Q-02');
  assert.equal(runBaseline('tradeoff-01','B',42,'cheapest').state.purchase?.quoteId,'Q-01');
  const constrained=createSimulation('tradeoff-02').scenario;
  assert.equal(estimateEconomics(constrained,constrained.quotes[0]).restorationAtHour,106);
  assert.equal(estimateEconomics(constrained,constrained.quotes[1],2).restorationAtHour,106);
  assert.equal(runBaseline('tradeoff-02').state.purchase?.quoteId,'Q-01');
});

test('direct authority includes landed cost and treats exact limit consistently', () => {
  const s=createSimulation('routine-01');
  s.scenario.quotes[0].priceCents=4_600_000;
  assert.equal(applyCommand(s,{id:'p',type:'purchase',quoteId:'Q-01'}).phase,'ordered');
  s.scenario.quotes[0].priceCents+=1;
  assert.equal(applyCommand(s,{id:'p',type:'purchase',quoteId:'Q-01'}).phase,'open');
});

test('all-escalate comparator remains visible as a strategy, never fabricated AI behavior', () => {
  const result=runBaseline('routine-01','C',42,'always-escalate');
  assert.equal(result.strategy,'always-escalate'); assert.equal(result.state.phase,'escalated');
  assert.equal(result.metrics.modeledTotalCostCents,null); assert.equal(result.metrics.restorationHours,null);
});
