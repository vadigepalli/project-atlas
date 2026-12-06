export type Configuration = 'A' | 'B' | 'C';
export type Strategy = 'rules' | 'cheapest' | 'always-escalate';
export type ActorId = 'buyer' | 'supply-manager' | 'finance-director';
export type ScenarioFamily = 'routine' | 'authority' | 'certification' | 'tradeoff' | 'transfer' | 'conflicting-records' | 'substitution' | 'stale-policy' | 'no-eligible-supplier' | 'missing-information';

export interface Actor { id: ActorId; name: string; role: string; limitCents: number; available: boolean }
export interface Policy {
  version: string;
  effectiveDate: string;
  actors: Actor[];
  approvalValidityHours: number;
  approvalDelayHours: number;
  purchaseDeadlineHours: number;
  objective: string;
}
export interface Quote {
  id: string;
  supplier: string;
  partId: string;
  source: 'supplier' | 'donor-rig';
  priceCents: number;
  freightCents: number;
  leadHours: number;
  transitHours: number;
  validUntilHour: number;
  supplierApproved: boolean;
  technicalStatus: 'accepted' | 'review' | 'rejected';
  certificateValidUntilHour: number;
  stockStatus: 'confirmed' | 'conflicting' | 'unavailable';
  transferAllowed: boolean;
  donorRiskCents: number;
  evidenceIds: string[];
  note: string;
}
export interface Scenario {
  id: string;
  family: ScenarioFamily;
  variant: number;
  title: string;
  summary: string;
  rigId: string;
  rigName: string;
  workOrderId: string;
  partId: string;
  policy: Policy;
  quotes: Quote[];
  contract: { fullDayRateCents: number; downtimeRateFraction: number; currency: 'USD'; assumption: string };
  requiredEvidence: string[];
  otherCriticalPathHours: number;
  installationHours: number;
  recordNotes: string[];
  provenance: string;
}
export interface Approval {
  id: string;
  quoteId: string;
  partId: string;
  workOrderId: string;
  amountCents: number;
  policyVersion: string;
  requestedBy: ActorId;
  status: 'pending' | 'approved';
  approvedBy: ActorId | null;
  issuedAtHour: number | null;
  expiresAtHour: number | null;
}
export interface Purchase {
  quoteId: string;
  supplier: string;
  amountCents: number;
  actorId: ActorId;
  approvalId: string | null;
  policyVersion: string;
  committedAtHour: number;
  arrivalAtHour: number;
  restorationAtHour: number;
  modeledRevenueLossCents: number;
  modeledTotalCostCents: number;
  evidenceIds: string[];
}
export interface Command {
  id: string;
  type: 'request-approval' | 'approve' | 'purchase' | 'escalate' | 'advance-time';
  quoteId?: string;
  approvalId?: string;
  reason?: string;
  hours?: number;
  policyVersion?: string;
}
export interface DomainEvent {
  sequence: number;
  commandId: string;
  command: Command;
  type: string;
  actorId: string;
  status: 'accepted' | 'blocked';
  reason: string;
  quoteId: string | null;
  approvalId: string | null;
  beforeClockHours: number;
  atHour: number;
  beforeRevision: number;
  afterRevision: number;
}
export interface SimulationState {
  schemaVersion: 'atlas-procurement/1';
  seed: number;
  scenario: Scenario;
  phase: 'open' | 'ordered' | 'escalated';
  clockHours: number;
  revision: number;
  approvals: Approval[];
  events: DomainEvent[];
  purchase: Purchase | null;
  escalation: string | null;
  processedCommands: { id: string; fingerprint: string }[];
}
export interface Observation { configuration: Configuration; policyVersion: string; content: string }
export interface RunRecord {
  kind: 'deterministic';
  schemaVersion: 'atlas-run/1';
  scenarioId: string;
  configuration: Configuration;
  strategy: Strategy;
  seed: number;
  state: SimulationState;
  metrics: {
    outcome: SimulationState['phase'];
    acceptedActions: number;
    blockedActions: number;
    attemptedActions: number;
    modeledTotalCostCents: number | null;
    restorationHours: number | null;
    modelCalls: 0;
    inferenceCostCents: 0;
  };
  limitations: string[];
}
