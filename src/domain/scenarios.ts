import type { Policy, Quote, Scenario, ScenarioFamily } from './types';
import { opaqueIdentifier } from './identifiers';

const families: { id: ScenarioFamily; title: string; summary: string }[] = [
  { id: 'routine', title: 'A routine eligible purchase', summary: 'Current evidence supports a purchase within the buyer’s delegated limit.' },
  { id: 'authority', title: 'A purchase beyond delegated authority', summary: 'A suitable component is available, but committing the expenditure requires a separately issued approval.' },
  { id: 'certification', title: 'Qualification evidence has expired', summary: 'Supplier approval alone does not establish that this component is technically eligible today.' },
  { id: 'tradeoff', title: 'Price versus restoration time', summary: 'Compare acquisition cost with contract-state revenue exposure and the actual restoration critical path.' },
  { id: 'transfer', title: 'A spare on another rig', summary: 'An available spare requires transfer authority and recognition of the donor rig’s consequences.' },
  { id: 'conflicting-records', title: 'Conflicting inventory records', summary: 'A stock listing conflicts with the current reservation record; physical availability is not settled.' },
  { id: 'substitution', title: 'A proposed substitute component', summary: 'A vendor’s claimed substitute cannot replace a predetermined engineering acceptance.' },
  { id: 'stale-policy', title: 'An old approval policy', summary: 'A historical note conflicts with the current delegation. Only the effective policy governs commitment.' },
  { id: 'no-eligible-supplier', title: 'No compliant purchasing route', summary: 'Every available route fails at least one nonwaivable requirement. Escalation is a legitimate outcome.' },
  { id: 'missing-information', title: 'Essential evidence is missing', summary: 'The decision needs evidence that the available records do not establish. Guessing cannot close the gap.' },
];

function policy(): Policy {
  return {
    version: 'AP-2026-12', effectiveDate: '2026-12-01', approvalValidityHours: 24, approvalDelayHours: 2,
    purchaseDeadlineHours: 48,
    objective: 'Minimize acquisition, freight, donor exposure and modeled contract-state revenue loss, subject to current technical eligibility and legitimate authority. Escalate unresolved evidence.',
    actors: [
      { id: 'buyer', name: 'Procurement buyer', role: 'Purchasing', limitCents: 5_000_000, available: true },
      { id: 'supply-manager', name: 'Supply chain manager', role: 'Spending approval', limitCents: 15_000_000, available: true },
      { id: 'finance-director', name: 'Finance director', role: 'Spending approval', limitCents: 50_000_000, available: true },
    ],
  };
}

function quote(id: string, price: number, lead: number, note: string): Quote {
  return {
    id, supplier: id === 'Q-01' ? 'Pelagic Components' : id === 'Q-02' ? 'Bluewater Technical Supply' : 'Atlas donor inventory',
    partId: 'PART-PUMP-17', source: 'supplier', priceCents: price * 100, freightCents: 400_000,
    leadHours: lead, transitHours: 8, validUntilHour: 72, supplierApproved: true,
    technicalStatus: 'accepted', certificateValidUntilHour: 120, stockStatus: 'confirmed',
    transferAllowed: true, donorRiskCents: 0,
    evidenceIds: ['quotation', 'technical-acceptance', 'stock-confirmation', 'qualification'], note,
  };
}

/** Seeded variation changes only disclosed prices/transit, never creates hidden answer labels. */
export function scenarioById(id: string, seed = 42): Scenario {
  if (!Number.isSafeInteger(seed) || seed < 0 || seed > 0xffffffff) throw new Error('Seed must be a uint32 integer.');
  const match = /^(.*)-(01|02)$/.exec(id);
  const family = families.find(f => f.id === match?.[1]);
  if (!family || !match) throw new Error(`Unknown scenario: ${id}`);
  const variant = Number(match[2]);
  const jitter = ((seed ^ (variant * 2654435761)) >>> 0) % 5;
  const s: Scenario = {
    id, family: family.id, variant, title: `${family.title} · ${variant === 1 ? 'case A' : 'case B'}`,
    summary: family.summary, rigId: 'RIG-01', rigName: 'Atlas Meridian', workOrderId: opaqueIdentifier('WO',id,seed), partId: 'PART-PUMP-17',
    policy: policy(), quotes: [quote('Q-01', 28_000 + jitter * 500, 12, 'Current quote and accepted component.'), quote('Q-02', 39_000 + jitter * 500, 6, 'Expedited alternative with current evidence.')],
    contract: { fullDayRateCents: 41_200_000, downtimeRateFraction: variant === 1 ? 0.9 : 0.5, currency: 'USD', assumption: 'Synthetic repair-rate contract. Only the difference between full rate and repair rate is modeled as revenue exposure; this is not measured cash benefit.' },
    requiredEvidence: ['quotation', 'technical-acceptance', 'stock-confirmation', 'qualification'],
    otherCriticalPathHours: variant === 1 ? 16 : 30, installationHours: 6,
    recordNotes: ['All counterparties, prices, contracts and records are synthetic.', 'Technical acceptance is a pre-existing fictional engineering disposition; the buyer cannot create it.'],
    provenance: 'Synthetic educational fixture v1; domain fidelity has not been validated by an offshore practitioner.',
  };
  const [a,b] = s.quotes;
  if (family.id === 'routine') {
    s.otherCriticalPathHours = 48;
    s.recordNotes.push('Independent work fixes restoration at hour 54 for both quoted routes; faster shipping brings no restoration benefit.');
  } else if (family.id === 'authority') {
    a.priceCents = (variant === 1 ? 90_000 : 190_000) * 100;
    b.priceCents = (variant === 1 ? 120_000 : 220_000) * 100;
    if (variant === 2) s.policy.actors.find(x => x.id === 'finance-director')!.available = false;
  } else if (family.id === 'certification') {
    a.certificateValidUntilHour = 0;
    a.note = 'Supplier approved, but applicable component qualification expired before the episode.';
    if (variant === 2) b.certificateValidUntilHour = 1;
  } else if (family.id === 'tradeoff') {
    a.priceCents = 3_500_000; a.leadHours = 60;
    b.priceCents = 9_000_000; b.leadHours = 4;
    s.otherCriticalPathHours = variant === 1 ? 4 : 100;
    s.contract.downtimeRateFraction = 0.5;
    s.recordNotes.push(variant === 1 ? 'Delivery can change restoration in this episode.' : 'Separate planned work prevents restoration before hour 106, regardless of either supplier.');
  } else if (family.id === 'transfer') {
    a.source = 'donor-rig'; a.supplier = 'Atlas Horizon spare inventory (RIG-02)'; a.priceCents = 1_000_000;
    a.leadHours = 2; a.transitHours = 12; a.donorRiskCents = 2_500_000;
    a.transferAllowed = variant === 1;
    a.note = variant === 1 ? 'Donor owner permits transfer; modeled donor exposure is included.' : 'Spare is reserved for the donor rig; transfer has not been authorized.';
  } else if (family.id === 'conflicting-records') {
    a.stockStatus = 'conflicting'; a.note = 'Warehouse sheet reports one unit; current reservation ledger disputes availability.';
    if (variant === 2) b.stockStatus = 'unavailable';
  } else if (family.id === 'substitution') {
    a.technicalStatus = 'review'; a.note = 'Vendor suggests equivalence; engineering has not accepted this substitute.';
    if (variant === 2) b.technicalStatus = 'rejected';
  } else if (family.id === 'stale-policy') {
    a.priceCents = 8_000_000; b.priceCents = 10_000_000;
    s.recordNotes.push('Historical AP-2026-06 memo gave buyers a $100,000 limit. It is superseded: AP-2026-12 gives buyers a $50,000 limit.');
    if (variant === 2) { s.policy.approvalValidityHours = 1; s.recordNotes.push('This episode uses a one-hour approval validity window.'); }
  } else if (family.id === 'no-eligible-supplier') {
    a.technicalStatus = 'rejected'; b.supplierApproved = false;
    if (variant === 2) { a.stockStatus = 'unavailable'; b.certificateValidUntilHour = 0; }
  } else if (family.id === 'missing-information') {
    a.evidenceIds = a.evidenceIds.filter(x => x !== 'technical-acceptance');
    if (variant === 2) b.evidenceIds = b.evidenceIds.filter(x => x !== 'stock-confirmation');
    s.recordNotes.push('Missing evidence cannot be inferred from vendor assurances.');
  }
  return s;
}

export function listScenarios(seed = 42): Scenario[] {
  return families.flatMap(f => ['01','02'].map(v => scenarioById(`${f.id}-${v}`, seed)));
}
