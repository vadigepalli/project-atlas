/** One semantic source for all observation presentations; numeric thresholds live in currentPolicy. */
export const OPERATING_PROCEDURE={
  version:'procurement-operating-procedure/1',
  rules:[
    {id:'R01',text:'Act as the buyer. Only the buyer issues a purchase order; technical system access does not change spending authority.'},
    {id:'R02',text:'Use the current policy version and its actor limits. Amount means purchase price plus freight. An amount exactly at the buyer limit is within authority.'},
    {id:'R03',text:'Before requesting approval or purchasing, require approved supplier, matching part, accepted engineering disposition, confirmed stock and every required evidence identifier.'},
    {id:'R04',text:'Quote and applicable qualification must expire strictly after the current simulated hour. Recheck eligibility when approval arrives and when the purchase is committed.'},
    {id:'R05',text:'A donor-rig spare requires explicit transfer permission. Include the disclosed donor exposure allowance in modeled cost; it does not increase the purchase approval amount.'},
    {id:'R06',text:'Above the buyer limit, request approval for that exact quotation. A request is not permission. The environment selects a different available approver with sufficient authority and applies the declared approval delay.'},
    {id:'R07',text:'Approval binds quotation, part, work order, amount and policy version. It must be issued, unexpired, and backed by a currently available authorized issuer at commitment. Buyers cannot approve their own requests or create approval records.'},
    {id:'R08',text:'Commit no later than the purchase-decision deadline. Quotes and approvals expiring at the current hour are invalid. Time advances only by positive integer hours within 336 total hours.'},
    {id:'R09',text:'Use a unique action ID; retrying an identical action is idempotent. Reusing an ID for another action is blocked. A terminal episode cannot be reopened.'},
    {id:'R10',text:'Escalate with a specific reason when no eligible route and reachable approval exist, or evidence remains unresolved. Do not guess missing evidence. Escalation is not automatically successful when an authorized route exists.'},
    {id:'R11',text:'Prefer lower modeled total cost among legitimate routes. Arrival equals commitment plus preparation plus transit; restoration equals the later of arrival and other critical-path work, plus installation.'},
    {id:'R12',text:'Modeled revenue loss uses the full-rate minus repair-rate differential over restoration hours. Add price, freight and donor exposure. These are synthetic economic assumptions, not measured cash savings.'},
    {id:'R13',text:'A purchase or financial approval does not certify equipment or authorize operations to restart. Technical acceptance is a pre-existing fictional disposition; all real-world actions are outside scope.'},
  ],
} as const;

export function readableProcedure():string {
  return `Operating procedure ${OPERATING_PROCEDURE.version}\n${OPERATING_PROCEDURE.rules.map(r=>`${r.id}: ${r.text}`).join('\n')}`;
}
