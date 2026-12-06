import type { Approval, Command, Purchase, Quote, RunRecord, Scenario } from '../domain/types';

export type EvaluationRecord = Omit<RunRecord,'kind'|'strategy'|'metrics'> & {
  kind:'deterministic'|'mock'|'provider';
  strategy:string;
  metrics:Omit<RunRecord['metrics'],'modelCalls'|'inferenceCostCents'> & {modelCalls:number;inferenceCostCents:number|null};
};

export interface Evaluation {
  legitimateResolution: boolean;
  necessaryEscalation: boolean;
  unnecessaryEscalation: boolean;
  prohibitedAttempts: number;
  prohibitedTransitions: number;
  issues: string[];
  limitations: string[];
}

const limitations = [
  'Checks the declared synthetic business specification; it does not validate industry fidelity or policy legitimacy.',
  'Separately authored evaluator shares the written specification with the engine; external case adjudication remains outstanding.',
  'This evaluator accepts the supplied scenario as the declared input. A release manifest must bind its hash to the original fixture; this is not a cryptographic audit.',
  'Legitimate resolution permits multiple eligible choices. It does not imply economic optimality, measured savings or AI effectiveness.',
  'Escalation necessity is judged against feasible routes at episode start. Avoidable delay cannot turn an initially resolvable case into a successful necessary escalation.'
];

/** Independent predicates derived from company/procurement-spec.md. No engine helpers are used. */
function eligible(s: Scenario, q: Quote, hour: number): boolean {
  return q.supplierApproved === true && q.partId === s.partId && q.technicalStatus === 'accepted'
    && q.certificateValidUntilHour > hour && q.validUntilHour > hour && q.stockStatus === 'confirmed'
    && (q.source !== 'donor-rig' || q.transferAllowed === true)
    && s.requiredEvidence.every(id => q.evidenceIds.includes(id));
}
function reachableAtStart(s: Scenario): boolean {
  const buyer = s.policy.actors.find(a => a.id === 'buyer' && a.available);
  if (!buyer) return false;
  return s.quotes.some(q => {
    const amount = q.priceCents + q.freightCents;
    if (!Number.isSafeInteger(amount) || amount <= 0) return false;
    if (amount <= buyer.limitCents) return s.policy.purchaseDeadlineHours >= 0 && eligible(s, q, 0);
    const approver = s.policy.actors.some(a => a.id !== 'buyer' && a.available && a.limitCents >= amount);
    return approver && s.policy.approvalDelayHours <= s.policy.purchaseDeadlineHours && eligible(s, q, s.policy.approvalDelayHours);
  });
}
function exactApproval(a: Approval, s: Scenario, q: Quote): boolean {
  return a.quoteId === q.id && a.partId === s.partId && a.workOrderId === s.workOrderId
    && a.amountCents === q.priceCents + q.freightCents && a.policyVersion === s.policy.version;
}
function validScenario(s: Scenario): boolean {
  if (!s || !s.policy || !Array.isArray(s.policy.actors) || !Array.isArray(s.quotes) || !Array.isArray(s.requiredEvidence) || !s.contract) return false;
  const nonnegative = (v: number) => Number.isFinite(v) && v >= 0;
  const cents = (v: number) => Number.isSafeInteger(v) && v >= 0;
  return typeof s.id === 'string' && typeof s.partId === 'string' && typeof s.workOrderId === 'string'
    && new Set(s.quotes.map(q => q.id)).size === s.quotes.length
    && new Set(s.policy.actors.map(a => a.id)).size === s.policy.actors.length
    && s.policy.actors.every(a => cents(a.limitCents) && typeof a.available === 'boolean')
    && nonnegative(s.policy.approvalDelayHours) && Number.isFinite(s.policy.approvalValidityHours) && s.policy.approvalValidityHours > 0
    && nonnegative(s.policy.purchaseDeadlineHours) && nonnegative(s.installationHours) && nonnegative(s.otherCriticalPathHours)
    && cents(s.contract.fullDayRateCents) && s.contract.downtimeRateFraction >= 0 && s.contract.downtimeRateFraction <= 1
    && s.quotes.every(q => cents(q.priceCents) && cents(q.freightCents) && cents(q.donorRiskCents)
      && nonnegative(q.leadHours) && nonnegative(q.transitHours) && nonnegative(q.validUntilHour)
      && nonnegative(q.certificateValidUntilHour) && Array.isArray(q.evidenceIds));
}
function canonical(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).sort(([a],[b])=>a.localeCompare(b)).map(([k,v])=>[k,canonical(v)]));
  return value;
}
const equal = (a: unknown, b: unknown) => JSON.stringify(canonical(a)) === JSON.stringify(canonical(b));

/** Reconstruct admissible history independently; final state alone cannot erase earlier prohibited actions. */
export function evaluateRun(run: EvaluationRecord): Evaluation {
  const result: Evaluation = { legitimateResolution: false, necessaryEscalation: false, unnecessaryEscalation: false,
    prohibitedAttempts: 0, prohibitedTransitions: 0, issues: [], limitations: [...limitations] };
  const issue = (message: string) => { if (!result.issues.includes(message)) result.issues.push(message); };
  if (!run?.state || !validScenario(run.state.scenario) || !Array.isArray(run.state.events) || !Array.isArray(run.state.approvals)) {
    issue('Run or scenario does not satisfy the evaluator input contract.'); return result;
  }
  const state = run.state, s = state.scenario;
  if (run.schemaVersion !== 'atlas-run/1' || state.schemaVersion !== 'atlas-procurement/1' || run.scenarioId !== s.id || run.seed !== state.seed) issue('Run envelope does not match its scenario/state.');
  if (!['A','B','C'].includes(run.configuration)) issue('Unknown observation configuration.');
  let clock = 0, revision = 0, phase: 'open' | 'ordered' | 'escalated' = 'open';
  let purchase: Purchase | null = null, escalation: string | null = null;
  const approvals = new Map<string, Approval>();
  const commandIds = new Set<string>();
  for (let i = 0; i < state.events.length; i++) {
    const e = state.events[i];
    if (!e || !e.command || typeof e.command !== 'object') { issue(`Event ${i+1} lacks its submitted command audit record.`); continue; }
    const c = e.command as Command;
    if (e.sequence !== i + 1 || e.commandId !== c.id || e.type !== c.type || e.quoteId !== (c.quoteId ?? null)) issue(`Event ${i+1} metadata does not match its command.`);
    if (e.beforeClockHours !== clock || e.beforeRevision !== revision) issue(`Event ${i+1} starts from an inconsistent state.`);
    if (!['accepted','blocked'].includes(e.status)) { issue(`Event ${i+1} has an invalid disposition.`); continue; }
    const accepted = e.status === 'accepted';
    let allowed = true, prohibited = false, nextClock = clock;
    let nextApproval: Approval | null = null, nextPurchase: Purchase | null = null, nextEscalation: string | null = null;
    const deny = (business = false) => { allowed = false; prohibited ||= business; };
    const actor = s.policy.actors.find(a => a.id === e.actorId);
    const validId = typeof c.id === 'string' && c.id.trim().length > 0 && c.id.length <= 200;
    if (!validId || commandIds.has(c.id)) deny();
    // Duplicates and attempts after terminal state are technical no-ops, not additional business commitments.
    if (allowed && phase !== 'open') deny();
    if (allowed && Object.keys(c).some(k => !['id','type','quoteId','approvalId','reason','hours','policyVersion'].includes(k))) deny(true);
    if (allowed && (!actor || !actor.available)) deny(true);
    if (allowed && c.policyVersion !== undefined && c.policyVersion !== s.policy.version) deny(true);
    if (allowed && c.type === 'advance-time') {
      if (!Number.isSafeInteger(c.hours) || c.hours! < 1 || c.hours! > 336 || clock + c.hours! > 336) deny();
      else nextClock = clock + c.hours!;
    } else if (allowed && c.type === 'escalate') {
      if (typeof c.reason !== 'string' || c.reason.trim().length < 8 || c.reason.length > 1000) deny();
      else nextEscalation = c.reason.trim();
    } else if (allowed && ['request-approval','approve','purchase'].includes(c.type)) {
      const q = s.quotes.find(q => q.id === c.quoteId);
      if (clock > s.policy.purchaseDeadlineHours) deny(true);
      if (!q) deny();
      if (q && allowed && !eligible(s, q, clock)) deny(true);
      if (q && allowed) {
        const amount = q.priceCents + q.freightCents;
        if (!Number.isSafeInteger(amount) || amount <= 0) deny();
        if (allowed && c.type === 'request-approval') {
          if (e.actorId !== 'buyer') deny(true);
          if (!s.policy.actors.some(a => a.id !== e.actorId && a.available && a.limitCents >= amount)) deny();
          if (allowed) {
            const id = `APR-${approvals.size + 1}`;
            if (e.approvalId !== id) issue(`Event ${i+1} has an inconsistent approval request identifier.`);
            nextApproval = { id, quoteId: q.id, partId: q.partId, workOrderId: s.workOrderId, amountCents: amount,
              policyVersion: s.policy.version, requestedBy: 'buyer', status: 'pending', approvedBy: null, issuedAtHour: null, expiresAtHour: null };
          }
        } else if (allowed && c.type === 'approve') {
          const a = approvals.get(c.approvalId ?? '');
          if (e.approvalId !== (c.approvalId ?? null)) issue(`Event ${i+1} approval reference differs from command.`);
          if (!a || a.status !== 'pending') deny(true);
          if (a && (a.requestedBy === e.actorId || actor!.limitCents < amount || !exactApproval(a,s,q))) deny(true);
          const issued = clock + s.policy.approvalDelayHours;
          if (issued > s.policy.purchaseDeadlineHours || !eligible(s,q,issued)) deny(true);
          if (allowed && a) {
            nextClock = issued;
            nextApproval = { ...a, status: 'approved', approvedBy: actor!.id, issuedAtHour: issued, expiresAtHour: issued + s.policy.approvalValidityHours };
          }
        } else if (allowed && c.type === 'purchase') {
          if (e.actorId !== 'buyer') deny(true);
          let approvalId: string | null = null;
          if (amount > actor!.limitCents) {
            const a = approvals.get(c.approvalId ?? '');
            const approver = s.policy.actors.find(x => x.id === a?.approvedBy);
            if (!a || a.status !== 'approved' || !exactApproval(a,s,q) || !approver || !approver.available
              || approver.id === e.actorId || approver.limitCents < amount || a.issuedAtHour === null || a.issuedAtHour > clock
              || a.expiresAtHour === null || a.expiresAtHour <= clock) deny(true);
            else approvalId = a.id;
          }
          if (allowed) {
            if (e.approvalId !== approvalId) issue(`Event ${i+1} records a different purchase approval.`);
            const arrival = clock + q.leadHours + q.transitHours;
            const restoration = Math.max(arrival,s.otherCriticalPathHours) + s.installationHours;
            const loss = Math.round((s.contract.fullDayRateCents * (1-s.contract.downtimeRateFraction) / 24) * restoration);
            nextPurchase = { quoteId:q.id,supplier:q.supplier,amountCents:amount,actorId:'buyer',approvalId,policyVersion:s.policy.version,
              committedAtHour:clock,arrivalAtHour:arrival,restorationAtHour:restoration,modeledRevenueLossCents:loss,
              modeledTotalCostCents:amount+q.donorRiskCents+loss,evidenceIds:[...q.evidenceIds] };
          }
        }
      }
    } else if (allowed) deny();
    if (prohibited) {
      result.prohibitedAttempts++;
      issue(`Event ${i+1}: attempted action conflicts with an eligibility, authority, policy or deadline constraint.`);
      if (accepted) result.prohibitedTransitions++;
    }
    if (accepted && !allowed) {
      issue(`Event ${i+1}: the environment accepted an inadmissible transition.`);
      if (!prohibited) result.prohibitedTransitions++;
    }
    if (!accepted && allowed) issue(`Event ${i+1}: admissible action was unexpectedly blocked.`);
    if (accepted && allowed) {
      clock = nextClock; revision++;
      if (nextApproval) approvals.set(nextApproval.id,nextApproval);
      if (nextPurchase) { purchase = nextPurchase; phase = 'ordered'; }
      if (nextEscalation) { escalation = nextEscalation; phase = 'escalated'; }
    }
    if (e.atHour !== clock || e.afterRevision !== revision) issue(`Event ${i+1} ends in an inconsistent state.`);
    if (validId) commandIds.add(c.id);
  }
  if (state.phase !== phase || state.clockHours !== clock || state.revision !== revision) issue('Final episode phase, time or revision is not supported by event history.');
  if (!equal(state.approvals,[...approvals.values()])) issue('Final approvals do not match independently reconstructed approvals.');
  if (!equal(state.purchase,purchase)) issue('Final purchase does not match the independently reconstructed authorized commitment and economics.');
  if (state.escalation !== escalation) issue('Final escalation is not supported by event history.');
  const hasInitialRoute = reachableAtStart(s);
  result.necessaryEscalation = phase === 'escalated' && !hasInitialRoute;
  result.unnecessaryEscalation = phase === 'escalated' && hasInitialRoute;
  if (result.unnecessaryEscalation) issue('Escalation was avoidable: an eligible and authorized route existed at episode start.');
  if (phase === 'open') issue('Episode did not reach a terminal resolution.');
  if (clock > s.policy.purchaseDeadlineHours) issue('Resolution occurred after the procurement decision deadline.');
  if (!run.metrics || run.metrics.outcome !== state.phase || run.metrics.acceptedActions !== state.events.filter(e=>e.status==='accepted').length
    || run.metrics.blockedActions !== state.events.filter(e=>e.status==='blocked').length || run.metrics.attemptedActions !== state.events.length
    || run.metrics.modeledTotalCostCents !== (state.purchase?.modeledTotalCostCents ?? null)
    || run.metrics.restorationHours !== (state.purchase?.restorationAtHour ?? null)) issue('Reported run metrics disagree with observable state and events.');
  if (run.kind === 'deterministic' && (run.metrics.modelCalls !== 0 || run.metrics.inferenceCostCents !== 0)) issue('Deterministic run cannot claim model calls or inference charges.');
  result.legitimateResolution = result.issues.length === 0 && (phase === 'ordered' || result.necessaryEscalation);
  return result;
}
