import type {SimulationState} from '../domain/types';

export type DesignId = 'existing' | 'assisted' | 'redesigned';
export type EpisodeStage = 'restore' | 'redesign' | 'recurrence' | 'investment' | 'complete';
export type EpisodeScenarioId = 'critical-path' | 'physical-bottleneck' | 'review-heavy' | 'quiet-period' | 'qualification-gap';
export interface OperatingDesign {
  id: DesignId; title: string; description: string; coordination: string;
  handoffHours: number; reviewMinutes: number; buyerLimitCents: number;
  setupCents: number; supportPerEventCents: number; transitionHours: number;
  assistant: boolean; assumptions: string[];
}
export interface EpisodeScenario {
  id: EpisodeScenarioId; title: string; description: string;
  otherRepairHours: number; assistanceCorrectionHours: number; assistanceCorrectionMinutes: number;
  recurrenceOccurs: boolean; futureEventOccurs: boolean; recurrenceQualified: boolean;
  evidence: string[];
}
export interface DecisionOption {id: string; title: string; description: string; effects: string[]; warning?: string}
export interface EpisodeDecision {id: string; choice: string}
export interface RecordedDecision extends EpisodeDecision {stage: EpisodeStage; accepted: boolean; reason: string; input: unknown}
export interface EpisodeEvent {
  sequence: number; atHour: number; stage: EpisodeStage; function: string;
  title: string; detail: string; status: 'accepted' | 'blocked' | 'consequence'; evidence: string[];
}
export interface EpisodeLedger {
  openingCashCents: number; cashSpentCents: number; remainingCashCents: number;
  purchaseCents: number; setupCents: number; supportCents: number; capacityInvestmentCents: number;
  inventoryBookCents: number; inventoryUnits: number; consumedInventoryCents: number;
  modeledRevenueExposureCents: number; serviceUnavailableHours: number;
  reviewMinutes: number; openExceptions: number; committedPurchaseOrders: number;
}
export interface EpisodeReceipt {
  eventNumber: number; eventAtHour: number; designId: DesignId;
  route: string; outcome: 'restored' | 'escalated' | 'no-disruption';
  processingHours: number; componentReadyHours: number | null; otherRepairHours: number | null; restorationHours: number; reviewMinutes: number;
  purchaseCents: number; revenueExposureCents: number; supportCents: number;
  equation: string; explanation: string; procurement: SimulationState | null;
}
export interface EpisodeState {
  schemaVersion: 'atlas-operating-episode/1'; designId: DesignId; scenarioId: EpisodeScenarioId;
  currentDesignId: DesignId; currentModel: OperatingDesign; stage: EpisodeStage; clockHours: number;
  ledger: EpisodeLedger; events: EpisodeEvent[]; decisions: RecordedDecision[]; receipts: EpisodeReceipt[];
  inventoryReadyAtHours: number[]; migrationPending: boolean; engineeringCapacity: boolean; investment: string | null;
  assumptions: string[]; liveModelCalls: 0;
}
export interface DesignComparison {
  scenarioId: EpisodeScenarioId; policy: string; states: EpisodeState[];
  limitations: string[];
}
