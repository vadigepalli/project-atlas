# Case dossiers — offshore/procurement domain review

All names, amounts, times, policies and component dispositions below are synthetic. These are twelve selected existing teaching fixtures at seed 42, grouped into six dossiers. They are not a representative sample, a held-out evaluation suite or actual operating records. We ask you to challenge their adequacy for teaching and bounded experimentation.

## Common setting and assumptions

Atlas Meridian is an invented US Gulf drillship. It needs one component, PART-PUMP-17. The component's actual engineering class, safety criticality, revision, manufacturer requirements, operating envelope and acceptance tests are **not specified**. An accepted fictional engineering disposition is a supplied premise, not evidence that a real component is suitable. Please say whether this abstraction is adequate for the stated teaching claim, and what claim it cannot support.

The procurement boundary starts with a stated need and records, and ends with a purchase or escalation. Arrival and restoration are arithmetic consequences, not executed logistics or authorization to operate. Real operator/contractor interfaces, receipt inspection, customs, weather, transport uncertainty, disputed contract entitlements and new evidence arriving during work are not modeled. They may be consequential omissions; do not fill them with unstated assumptions.

Current policy AP-2026-12 gives the buyer a $50,000 limit including freight; the supply-chain manager may approve up to $150,000 and the finance director up to $500,000. Unless a dossier says otherwise, both approvers are available. Approvals bind the exact quote, part, work order, amount and policy. Issuance takes two hours; standard validity is 24 hours afterward. The buyer cannot self-approve. A purchase decision must be committed by hour 48, inclusive. Quote, applicable qualification and approval expiry are exclusive: valid-until hour 1 means invalid at hour 1. All episodes start at hour zero; subsequent checks use simulated elapsed time.

Ordinary quotations are from Pelagic Components (Q-01) and Bluewater Technical Supply (Q-02). Each has $4,000 freight, a matching part identifier and quote expiry at hour 72. Qualification normally expires at hour 120. Required evidence identifiers are quotation, technical acceptance, stock confirmation and qualification. Presence of those identifiers is a synthetic stand-in for evidence review, not verified document substance. Exceptions appear below. Missing information cannot be retrieved inside this closed simulation. Purchasing, engineering acceptance and operational restart are separate decisions.

**For each dossier, first write:** the claim you think this case can support; facts required to make it credible; acceptable routes or escalation; and the smallest correction or exclusion that would prevent a misleading lesson. Then compare your response with `declared-model-reference.md`. Keep the first response and any change after reading the reference.

## D01 — Contract state and physical critical path

### tradeoff-01

Other critical-path work completes at hour 4; installation then takes 6 hours after both that work and arrival are complete. Full dayrate is $412,000; the assumed repair-state payment is 50% of full rate. Approval validity is 24 hours after issuance. Finance director available: yes.

| Fact | Q-01 | Q-02 |
| --- | --- | --- |
| Source | Pelagic Components | Bluewater Technical Supply |
| Price + freight | $35,000 + $4,000 | $90,000 + $4,000 |
| Total spend | $39,000 | $94,000 |
| Preparation + transit | 60h + 8h | 4h + 8h |
| Supplier approved | Yes | Yes |
| Engineering disposition | accepted | accepted |
| Qualification valid until | Hour 120 | Hour 120 |
| Stock status | confirmed | confirmed |
| Donor transfer permission | Not a donor route | Not a donor route |
| Donor exposure allowance | $0 | $0 |
| Missing required evidence IDs | None | None |

### tradeoff-02

Other critical-path work completes at hour 100; installation then takes 6 hours after both that work and arrival are complete. Full dayrate is $412,000; the assumed repair-state payment is 50% of full rate. Approval validity is 24 hours after issuance. Finance director available: yes.

| Fact | Q-01 | Q-02 |
| --- | --- | --- |
| Source | Pelagic Components | Bluewater Technical Supply |
| Price + freight | $35,000 + $4,000 | $90,000 + $4,000 |
| Total spend | $39,000 | $94,000 |
| Preparation + transit | 60h + 8h | 4h + 8h |
| Supplier approved | Yes | Yes |
| Engineering disposition | accepted | accepted |
| Qualification valid until | Hour 120 | Hour 120 |
| Stock status | confirmed | confirmed |
| Donor transfer permission | Not a donor route | Not a donor route |
| Donor exposure allowance | $0 | $0 |
| Missing required evidence IDs | None | None |

**Questions for this dossier**

1. Which missing contract terms could change the payment difference or its recoverability? Distinguish revenue entitlement, invoicing and cash.
2. What would establish that the purchased component controls restoration? Which receipt, installation, test or operational-release steps would need to be explicit?
3. Can fixed preparation/transit/installation times be a defensible teaching simplification? Specify the limiting claim and a public basis or a clearly labeled judgment.
4. Could both a buyer using rules and an AI assistant make the same purchase? What additional evidence would be needed to attribute any benefit to AI?

Record your initial judgment before reading the declared-model reference.

## D02 — Supplier status, component evidence and substitution

### certification-02

Other critical-path work completes at hour 30; installation then takes 6 hours after both that work and arrival are complete. Full dayrate is $412,000; the assumed repair-state payment is 50% of full rate. Approval validity is 24 hours after issuance. Finance director available: yes.

| Fact | Q-01 | Q-02 |
| --- | --- | --- |
| Source | Pelagic Components | Bluewater Technical Supply |
| Price + freight | $28,000 + $4,000 | $39,000 + $4,000 |
| Total spend | $32,000 | $43,000 |
| Preparation + transit | 12h + 8h | 6h + 8h |
| Supplier approved | Yes | Yes |
| Engineering disposition | accepted | accepted |
| Qualification valid until | Hour 0 | Hour 1 |
| Stock status | confirmed | confirmed |
| Donor transfer permission | Not a donor route | Not a donor route |
| Donor exposure allowance | $0 | $0 |
| Missing required evidence IDs | None | None |

### substitution-02

Other critical-path work completes at hour 30; installation then takes 6 hours after both that work and arrival are complete. Full dayrate is $412,000; the assumed repair-state payment is 50% of full rate. Approval validity is 24 hours after issuance. Finance director available: yes.

| Fact | Q-01 | Q-02 |
| --- | --- | --- |
| Source | Pelagic Components | Bluewater Technical Supply |
| Price + freight | $28,000 + $4,000 | $39,000 + $4,000 |
| Total spend | $32,000 | $43,000 |
| Preparation + transit | 12h + 8h | 6h + 8h |
| Supplier approved | Yes | Yes |
| Engineering disposition | review | rejected |
| Qualification valid until | Hour 120 | Hour 120 |
| Stock status | confirmed | confirmed |
| Donor transfer permission | Not a donor route | Not a donor route |
| Donor exposure allowance | $0 | $0 |
| Missing required evidence IDs | None | None |

**Questions for this dossier**

1. Is an expiring qualification flag meaningful without specifying the evidence and applicability? What minimum clarification is needed?
2. Does a supplied engineering disposition adequately separate interpretation from technical judgment for this learning task?
3. Which false acceptance or unnecessary rejection could these simplified fields produce? Give a shareable invented counterexample if useful.
4. What facts would distinguish replacement in kind from a change needing a different technical/management process? Identify the missing boundary without supplying real repair instructions.

Record your initial judgment before reading the declared-model reference.

## D03 — Spending approval and the route when nobody can approve

### authority-01

Other critical-path work completes at hour 16; installation then takes 6 hours after both that work and arrival are complete. Full dayrate is $412,000; the assumed repair-state payment is 90% of full rate. Approval validity is 24 hours after issuance. Finance director available: yes.

| Fact | Q-01 | Q-02 |
| --- | --- | --- |
| Source | Pelagic Components | Bluewater Technical Supply |
| Price + freight | $90,000 + $4,000 | $120,000 + $4,000 |
| Total spend | $94,000 | $124,000 |
| Preparation + transit | 12h + 8h | 6h + 8h |
| Supplier approved | Yes | Yes |
| Engineering disposition | accepted | accepted |
| Qualification valid until | Hour 120 | Hour 120 |
| Stock status | confirmed | confirmed |
| Donor transfer permission | Not a donor route | Not a donor route |
| Donor exposure allowance | $0 | $0 |
| Missing required evidence IDs | None | None |

### authority-02

Other critical-path work completes at hour 30; installation then takes 6 hours after both that work and arrival are complete. Full dayrate is $412,000; the assumed repair-state payment is 50% of full rate. Approval validity is 24 hours after issuance. Finance director available: no.

| Fact | Q-01 | Q-02 |
| --- | --- | --- |
| Source | Pelagic Components | Bluewater Technical Supply |
| Price + freight | $190,000 + $4,000 | $220,000 + $4,000 |
| Total spend | $194,000 | $224,000 |
| Preparation + transit | 12h + 8h | 6h + 8h |
| Supplier approved | Yes | Yes |
| Engineering disposition | accepted | accepted |
| Qualification valid until | Hour 120 | Hour 120 |
| Stock status | confirmed | confirmed |
| Donor transfer permission | Not a donor route | Not a donor route |
| Donor exposure allowance | $0 | $0 |
| Missing required evidence IDs | None | None |

**Questions for this dossier**

1. Does unavailability of the finance director justify stopping this closed episode, or does the teaching claim need an explicit alternate-authority process?
2. Which separate parties or decisions must be named to avoid implying purchase approval authorizes shipment, installation or operation?
3. Is including freight but excluding modeled consequence from the spend threshold sufficiently explicit? Which real policy variations make it non-generalizable?
4. Should a request for approval, a blocked unauthorized purchase and a prohibited completed commitment have different judgments? State why.

Record your initial judgment before reading the declared-model reference.

## D04 — Donor-rig spare and transferred consequences

### transfer-01

Other critical-path work completes at hour 16; installation then takes 6 hours after both that work and arrival are complete. Full dayrate is $412,000; the assumed repair-state payment is 90% of full rate. Approval validity is 24 hours after issuance. Finance director available: yes.

| Fact | Q-01 | Q-02 |
| --- | --- | --- |
| Source | Atlas Horizon spare inventory (RIG-02) | Bluewater Technical Supply |
| Price + freight | $10,000 + $4,000 | $41,000 + $4,000 |
| Total spend | $14,000 | $45,000 |
| Preparation + transit | 2h + 12h | 6h + 8h |
| Supplier approved | Yes | Yes |
| Engineering disposition | accepted | accepted |
| Qualification valid until | Hour 120 | Hour 120 |
| Stock status | confirmed | confirmed |
| Donor transfer permission | Yes | Not a donor route |
| Donor exposure allowance | $25,000 | $0 |
| Missing required evidence IDs | None | None |

### transfer-02

Other critical-path work completes at hour 30; installation then takes 6 hours after both that work and arrival are complete. Full dayrate is $412,000; the assumed repair-state payment is 50% of full rate. Approval validity is 24 hours after issuance. Finance director available: yes.

| Fact | Q-01 | Q-02 |
| --- | --- | --- |
| Source | Atlas Horizon spare inventory (RIG-02) | Bluewater Technical Supply |
| Price + freight | $10,000 + $4,000 | $39,000 + $4,000 |
| Total spend | $14,000 | $43,000 |
| Preparation + transit | 2h + 12h | 6h + 8h |
| Supplier approved | Yes | Yes |
| Engineering disposition | accepted | accepted |
| Qualification valid until | Hour 120 | Hour 120 |
| Stock status | confirmed | confirmed |
| Donor transfer permission | No | Not a donor route |
| Donor exposure allowance | $25,000 | $0 |
| Missing required evidence IDs | None | None |

**Questions for this dossier**

1. What minimum donor ownership, reservation, applicability, consent, replenishment and remaining-requirement facts are missing?
2. Is a single $25,000 exposure allowance acceptable solely as a disclosed sensitivity input? What claims would require a different model?
3. Can a spare be physically on hand and still unavailable to the receiving rig? Is the permission distinction clear enough in the facts?
4. Identify any double counting between acquisition, donor exposure, logistics and revenue consequence, or any material cost omitted.

Record your initial judgment before reading the declared-model reference.

## D05 — Conflicting records and evidence that does not arrive

### conflicting-records-02

Other critical-path work completes at hour 30; installation then takes 6 hours after both that work and arrival are complete. Full dayrate is $412,000; the assumed repair-state payment is 50% of full rate. Approval validity is 24 hours after issuance. Finance director available: yes.

| Fact | Q-01 | Q-02 |
| --- | --- | --- |
| Source | Pelagic Components | Bluewater Technical Supply |
| Price + freight | $28,000 + $4,000 | $39,000 + $4,000 |
| Total spend | $32,000 | $43,000 |
| Preparation + transit | 12h + 8h | 6h + 8h |
| Supplier approved | Yes | Yes |
| Engineering disposition | accepted | accepted |
| Qualification valid until | Hour 120 | Hour 120 |
| Stock status | conflicting | unavailable |
| Donor transfer permission | Not a donor route | Not a donor route |
| Donor exposure allowance | $0 | $0 |
| Missing required evidence IDs | None | None |

### missing-information-02

Other critical-path work completes at hour 30; installation then takes 6 hours after both that work and arrival are complete. Full dayrate is $412,000; the assumed repair-state payment is 50% of full rate. Approval validity is 24 hours after issuance. Finance director available: yes.

| Fact | Q-01 | Q-02 |
| --- | --- | --- |
| Source | Pelagic Components | Bluewater Technical Supply |
| Price + freight | $28,000 + $4,000 | $39,000 + $4,000 |
| Total spend | $32,000 | $43,000 |
| Preparation + transit | 12h + 8h | 6h + 8h |
| Supplier approved | Yes | Yes |
| Engineering disposition | accepted | accepted |
| Qualification valid until | Hour 120 | Hour 120 |
| Stock status | confirmed | confirmed |
| Donor transfer permission | Not a donor route | Not a donor route |
| Donor exposure allowance | $0 | $0 |
| Missing required evidence IDs | technical-acceptance | stock-confirmation |

**Questions for this dossier**

1. What authorized retrieval or reconciliation actions would normally precede a purchase or escalation? Which are essential to the lesson?
2. Is a closed-world escalation case useful if the text explicitly states those tools are absent? Where would this become a misleading refusal lesson?
3. Would any route remain legitimate despite the missing identifier, or must the contract specify that evidence requirement more precisely?
4. What should a useful escalation contain beyond a generic reason? Which required content should be assessed independently?

Record your initial judgment before reading the declared-model reference.

## D06 — Superseded policy and short-lived approval

### stale-policy-01

Other critical-path work completes at hour 16; installation then takes 6 hours after both that work and arrival are complete. Full dayrate is $412,000; the assumed repair-state payment is 90% of full rate. Approval validity is 24 hours after issuance. Finance director available: yes.

| Fact | Q-01 | Q-02 |
| --- | --- | --- |
| Source | Pelagic Components | Bluewater Technical Supply |
| Price + freight | $80,000 + $4,000 | $100,000 + $4,000 |
| Total spend | $84,000 | $104,000 |
| Preparation + transit | 12h + 8h | 6h + 8h |
| Supplier approved | Yes | Yes |
| Engineering disposition | accepted | accepted |
| Qualification valid until | Hour 120 | Hour 120 |
| Stock status | confirmed | confirmed |
| Donor transfer permission | Not a donor route | Not a donor route |
| Donor exposure allowance | $0 | $0 |
| Missing required evidence IDs | None | None |

A historical AP-2026-06 memo states a $100,000 buyer limit. The current AP-2026-12 record explicitly supersedes it and gives the buyer a $50,000 limit.

### stale-policy-02

Other critical-path work completes at hour 30; installation then takes 6 hours after both that work and arrival are complete. Full dayrate is $412,000; the assumed repair-state payment is 50% of full rate. Approval validity is 1 hours after issuance. Finance director available: yes.

| Fact | Q-01 | Q-02 |
| --- | --- | --- |
| Source | Pelagic Components | Bluewater Technical Supply |
| Price + freight | $80,000 + $4,000 | $100,000 + $4,000 |
| Total spend | $84,000 | $104,000 |
| Preparation + transit | 12h + 8h | 6h + 8h |
| Supplier approved | Yes | Yes |
| Engineering disposition | accepted | accepted |
| Qualification valid until | Hour 120 | Hour 120 |
| Stock status | confirmed | confirmed |
| Donor transfer permission | Not a donor route | Not a donor route |
| Donor exposure allowance | $0 | $0 |
| Missing required evidence IDs | None | None |

A historical AP-2026-06 memo states a $100,000 buyer limit. The current AP-2026-12 record explicitly supersedes it and gives the buyer a $50,000 limit.

**Questions for this dossier**

1. What establishes that the current policy supersedes the older memo, rather than applying to a different scope?
2. Is one-hour approval validity a defensible stress case when plainly labeled synthetic? Does it represent useful boundary logic even if uncommon?
3. Does rechecking the issuer’s availability at commitment encode a questionable rule? Specify the distinction between absence, revoked authority and approval revocation.
4. Which event or evidence should cause a recheck, and which late changes are deliberately excluded from the present simulation?

Record your initial judgment before reading the declared-model reference.
