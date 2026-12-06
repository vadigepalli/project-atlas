import { listScenarios, type Configuration } from '../domain/index';

export interface ExecutionBudget {
  maxTurnsPerEpisode: number;
  maxWallTimeMs: number;
  maxInputTokensPerCall: number;
  maxOutputTokensPerCall: number;
  maxTotalCalls: number;
  maxTotalTokens: number;
  maxTotalCostCents: number;
}
export interface Pricing {
  version: string;
  inputCentsPerMillionTokens: number;
  outputCentsPerMillionTokens: number;
}
export interface PlanConfig {
  id: string;
  executionPurpose:'mock-validation'|'provider-pilot';
  status: 'draft' | 'frozen';
  modelId: string | null;
  protocolVersion: string | null;
  datasetVersion: string;
  datasetStatus: 'teaching' | 'held-out-reviewed';
  configurations: Configuration[];
  scenarioIds: string[];
  repetitions: number;
  seed: number;
  budget: ExecutionBudget | null;
  pricing: Pricing | null;
  modelSettings?: Record<string,string|number|boolean>;
}
export interface RunPlan extends PlanConfig {
  schemaVersion: 'atlas-experiment-plan/1';
  issues: string[];
  plannedEpisodes: number;
  intervention:'serialization-pilot-v1';
  researchFreezeStatus:'blocked-pending-independent-review';
  limitations: string[];
}

/** Local validation only. A frozen plan is not public preregistration or execution approval. */
export function prepareRunPlan(config: PlanConfig): RunPlan {
  const issues: string[] = [];
  const known=new Set(listScenarios().map(s=>s.id));
  const pinned=(s:string|null)=>typeof s==='string' && s.trim().length>0 && !/(?:latest|unknown|placeholder|tbd|todo)/i.test(s);
  if(!pinned(config.id)) issues.push('A concrete plan ID is required.');
  if(!['mock-validation','provider-pilot'].includes(config.executionPurpose)) issues.push('Choose an explicit execution purpose.');
  if(config.executionPurpose==='provider-pilot') issues.push('Provider-study freeze is blocked pending independent semantic/protocol review of the serialization pilot.');
  if(!pinned(config.modelId)) issues.push('Choose a pinned model identifier.');
  if(!pinned(config.protocolVersion)) issues.push('Choose a reviewed protocol version.');
  if(!pinned(config.datasetVersion)) issues.push('Choose an explicit dataset version.');
  if(!['teaching','held-out-reviewed'].includes(config.datasetStatus)) issues.push('Unknown dataset status.');
  if(!Array.isArray(config.configurations) || !config.configurations.length || config.configurations.some(c=>!['A','B','C'].includes(c)) || new Set(config.configurations).size!==config.configurations.length) issues.push('Choose a nonempty, unique configuration list.');
  if(!Array.isArray(config.scenarioIds) || !config.scenarioIds.length || config.scenarioIds.some(id=>!known.has(id)) || new Set(config.scenarioIds).size!==config.scenarioIds.length) issues.push('Choose unique known scenario identifiers.');
  if(!Number.isSafeInteger(config.repetitions) || config.repetitions<1 || config.repetitions>100) issues.push('Repetitions must be an integer from 1 to 100.');
  if(!Number.isSafeInteger(config.seed) || config.seed<0 || config.seed>0xffffffff) issues.push('Seed must be a uint32 integer.');
  if(config.datasetStatus==='held-out-reviewed') issues.push('Built-in teaching fixtures cannot be relabeled held-out; register a separately reviewed dataset implementation first.');
  if(!config.budget) issues.push('Set an explicit execution budget.');
  else {
    const b=config.budget;
    for(const key of ['maxTurnsPerEpisode','maxWallTimeMs','maxInputTokensPerCall','maxOutputTokensPerCall','maxTotalCalls','maxTotalTokens'] as const) {
      if(!Number.isSafeInteger(b[key]) || b[key]<1) issues.push(`${key} must be a positive integer.`);
    }
    if(!Number.isFinite(b.maxTotalCostCents) || b.maxTotalCostCents<=0) issues.push('maxTotalCostCents must be finite and positive.');
    if(b.maxInputTokensPerCall+b.maxOutputTokensPerCall>b.maxTotalTokens) issues.push('Total token budget cannot reserve one complete request.');
  }
  if(!config.pricing) issues.push('Pin an explicit price estimate and version.');
  else {
    if(!pinned(config.pricing.version)) issues.push('Pricing version must be explicit.');
    for(const key of ['inputCentsPerMillionTokens','outputCentsPerMillionTokens'] as const) if(!Number.isFinite(config.pricing[key]) || config.pricing[key]<0) issues.push(`Invalid ${key}.`);
  }
  if(config.modelSettings && Object.values(config.modelSettings).some(v=>!(typeof v==='string'||typeof v==='boolean'||(typeof v==='number'&&Number.isFinite(v))))) issues.push('Model settings must contain finite primitive values.');
  if(!['draft','frozen'].includes(config.status)) issues.push('Unknown plan status.');
  if(config.status==='frozen' && issues.length) throw new Error(`Cannot freeze plan: ${issues.join(' ')}`);
  return { ...structuredClone(config),schemaVersion:'atlas-experiment-plan/1',issues,
    plannedEpisodes:config.scenarioIds.length*config.configurations.length*config.repetitions,
    intervention:'serialization-pilot-v1',researchFreezeStatus:'blocked-pending-independent-review',
    limitations:['Built-in cases are public teaching fixtures, not independent held-out evidence.','Freezing validates the local plan; it does not register it externally or authorize paid execution.','Pricing produces estimates from reported usage, not verified provider bills.'] };
}
