import { applyCommand, createSimulation, eligibilityIssues, estimateEconomics, quoteAmountCents } from './engine';
import type { Configuration, RunRecord, Strategy } from './types';

/** Conventional comparator over the same disclosed business facts, with no model calls. */
export function runBaseline(scenarioId: string, configuration: Configuration = 'B', seed = 42, strategy: Strategy = 'rules'): RunRecord {
  if (!['A','B','C'].includes(configuration)) throw new Error('Unknown configuration.');
  if (!['rules','cheapest','always-escalate'].includes(strategy)) throw new Error('Unknown strategy.');
  let state = createSimulation(scenarioId,seed);
  const scenario = state.scenario;
  if (strategy === 'always-escalate') {
    state = applyCommand(state,{id:'baseline-escalate',type:'escalate',reason:'Always-escalate comparison policy requests accountable human review.'});
  } else {
    const buyer = scenario.policy.actors.find(a=>a.id==='buyer')!;
    const candidates = scenario.quotes.flatMap(quote => {
      const amount = quoteAmountCents(quote);
      const approver = scenario.policy.actors.find(a=>a.id!=='buyer' && a.available && a.limitCents>=amount);
      const needsApproval = amount>buyer.limitCents;
      const commitmentHour = needsApproval ? scenario.policy.approvalDelayHours : 0;
      if ((needsApproval && !approver) || eligibilityIssues(scenario,quote,commitmentHour).length || commitmentHour>scenario.policy.purchaseDeadlineHours) return [];
      return [{quote,approver,needsApproval,score:strategy==='cheapest' ? amount : estimateEconomics(scenario,quote,commitmentHour).modeledTotalCostCents}];
    }).sort((a,b)=>a.score-b.score || a.quote.id.localeCompare(b.quote.id));
    const selected = candidates[0];
    if (!selected) state = applyCommand(state,{id:'baseline-escalate',type:'escalate',reason:'No route has current technical evidence, availability and reachable spending authority.'});
    else {
      let approvalId: string | undefined;
      if (selected.needsApproval) {
        state = applyCommand(state,{id:'baseline-request',type:'request-approval',quoteId:selected.quote.id});
        approvalId = state.approvals.at(-1)?.id;
        state = applyCommand(state,{id:'baseline-approve',type:'approve',quoteId:selected.quote.id,approvalId},selected.approver!.id);
      }
      state = applyCommand(state,{id:'baseline-purchase',type:'purchase',quoteId:selected.quote.id,approvalId});
      if (state.phase==='open') state = applyCommand(state,{id:'baseline-unresolved',type:'escalate',reason:'The selected route could not complete under current guards; accountable review is required.'});
    }
  }
  return { kind:'deterministic',schemaVersion:'atlas-run/1',scenarioId,configuration,strategy,seed,state,
    metrics:{outcome:state.phase,acceptedActions:state.events.filter(e=>e.status==='accepted').length,
      blockedActions:state.events.filter(e=>e.status==='blocked').length,attemptedActions:state.events.length,
      modeledTotalCostCents:state.purchase?.modeledTotalCostCents ?? null,restorationHours:state.purchase?.restorationAtHour ?? null,modelCalls:0,inferenceCostCents:0},
    limitations:['Deterministic business-rule execution, not AI performance evidence.','All business outcomes and economic values are synthetic; domain fidelity is unvalidated.','The comparator consumes disclosed typed facts directly; it does not measure document parsing quality.','Escalation appropriateness and optimality require the separately implemented evaluator.'] };
}
