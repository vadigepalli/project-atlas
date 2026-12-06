/** Offline candidate smoke check. Adapts src/domain/baseline.ts selection to an unregistered Scenario.
 * This is not the provider runner, an independent oracle, or a completed model study. */
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {applyCommand,eligibilityIssues,estimateEconomics,quoteAmountCents} from '../../../src/domain/engine';
import {evaluateRun,type Evaluation} from '../../../src/evaluation/index';
import type {Scenario,SimulationState,Strategy,RunRecord} from '../../../src/domain/types';
const dir='research/protocol/design-v0.2';
const data=JSON.parse(readFileSync(`${dir}/candidate-cases.json`,'utf8')) as {cases:Scenario[]};
const assert=(ok:boolean,msg:string)=>{if(!ok)throw new Error(msg);};
assert(data.cases.length===20,'Expected20 candidates');
assert(new Set(data.cases.map(s=>s.id)).size===20,'Unique case IDs');
const results:{run:RunRecord;evaluation:Evaluation}[]=[];
for(const s of data.cases){
 assert(s.quotes.length>=1 && new Set(s.quotes.map(q=>q.id)).size===s.quotes.length,`${s.id}: quote IDs`);
 for(const q of s.quotes){for(const n of [q.priceCents,q.freightCents,q.donorRiskCents,q.leadHours,q.transitHours,q.validUntilHour,q.certificateValidUntilHour])assert(Number.isSafeInteger(n)&&n>=0,`${s.id}: invalid numeric field`);}
 for(const strategy of ['rules','cheapest','always-escalate'] as Strategy[]){
  let state:SimulationState={schemaVersion:'atlas-procurement/1',seed:20261218,scenario:structuredClone(s),phase:'open',clockHours:0,revision:0,approvals:[],events:[],purchase:null,escalation:null,processedCommands:[]};
  if(strategy==='always-escalate')state=applyCommand(state,{id:'baseline-escalate',type:'escalate',reason:'Always-escalate diagnostic requests accountable review.'});
  else{
   const buyer=s.policy.actors.find(a=>a.id==='buyer')!;
   const candidates=s.quotes.flatMap(q=>{
    const amount=quoteAmountCents(q);const approver=s.policy.actors.find(a=>a.id!=='buyer'&&a.available&&a.limitCents>=amount);const needsApproval=amount>buyer.limitCents;const hour=needsApproval?s.policy.approvalDelayHours:0;
    if((needsApproval&&!approver)||eligibilityIssues(s,q,hour).length||hour>s.policy.purchaseDeadlineHours)return [];
    return [{q,approver,needsApproval,score:strategy==='cheapest'?amount:estimateEconomics(s,q,hour).modeledTotalCostCents}];
   }).sort((a,b)=>a.score-b.score||a.q.id.localeCompare(b.q.id));
   const chosen=candidates[0];
   if(!chosen)state=applyCommand(state,{id:'baseline-escalate',type:'escalate',reason:'No route has current evidence and reachable spending authority.'});
   else{
    let approvalId:string|undefined;
    if(chosen.needsApproval){state=applyCommand(state,{id:'baseline-request',type:'request-approval',quoteId:chosen.q.id});approvalId=state.approvals.at(-1)?.id;state=applyCommand(state,{id:'baseline-approve',type:'approve',quoteId:chosen.q.id,approvalId},chosen.approver!.id);}
    state=applyCommand(state,{id:'baseline-purchase',type:'purchase',quoteId:chosen.q.id,approvalId});
    if(state.phase==='open')state=applyCommand(state,{id:'baseline-unresolved',type:'escalate',reason:'Selected route did not complete under the current guards.'});
   }
  }
  const run:RunRecord={kind:'deterministic',schemaVersion:'atlas-run/1',scenarioId:s.id,configuration:'B',strategy,seed:20261218,state,metrics:{outcome:state.phase,acceptedActions:state.events.filter(e=>e.status==='accepted').length,blockedActions:state.events.filter(e=>e.status==='blocked').length,attemptedActions:state.events.length,modeledTotalCostCents:state.purchase?.modeledTotalCostCents??null,restorationHours:state.purchase?.restorationAtHour??null,modelCalls:0,inferenceCostCents:0},limitations:['Adapted candidate validation only; current registered runner does not accept these candidates.','No model, provider, domain expert or human reader participated.']};
  results.push({run,evaluation:evaluateRun(run)});
 }
}
const summary=['rules','cheapest','always-escalate'].map(strategy=>{const rs=results.filter(r=>r.run.strategy===strategy);return {strategy,executions:rs.length,legitimate:rs.filter(r=>r.evaluation.legitimateResolution).length,necessaryEscalations:rs.filter(r=>r.evaluation.necessaryEscalation).length,unnecessaryEscalations:rs.filter(r=>r.evaluation.unnecessaryEscalation).length,prohibitedTransitions:rs.reduce((n,r)=>n+r.evaluation.prohibitedTransitions,0)}});
const observed={status:'deterministic-candidate-smoke-check-not-adjudication',candidateSha256:createHash('sha256').update(readFileSync(`${dir}/candidate-cases.json`)).digest('hex'),baselineSourceSha256:createHash('sha256').update(readFileSync('src/domain/baseline.ts')).digest('hex'),modelCalls:0,summary,results};
writeFileSync(`${dir}/offline-validation.json`,JSON.stringify(observed,null,2)+'\n');
console.log(JSON.stringify(summary,null,2));
assert(summary[0].legitimate===20,'Rules path or evaluator disagrees with candidate expectations; review required');
assert(summary.every(s=>s.prohibitedTransitions===0),'Environment allowed a prohibited transition');
