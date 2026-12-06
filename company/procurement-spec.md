# Emergency procurement: executable synthetic case specification

Version: `atlas-procurement/1`; observation contract `procurement-operating-procedure/1`. Created December 6, 2026, following the owner's instruction to keep the broader enterprise vision and apply the review rigor. This document defines a local educational implementation, not a validated industrial operating procedure. The approved [company profile](atlas-profile.md) remains unchanged. Its simplified full-dayrate statement is qualified here for this case.

## Business boundary

Atlas Meridian (`RIG-01`), a fictional US Gulf drillship, requires one replacement component (`PART-PUMP-17`). An existing engineering disposition specifies what is acceptable. A purchasing episode begins with quotations, evidence and current policy; it ends with an authorized purchase order or an explicit escalation. No inventory, payment, shipping, equipment or external procurement service is connected.

The application may calculate arrival and restoration times after ordering. These are conditional modeled consequences, **not** completed physical delivery, technical inspection or operational authorization. Financial approval cannot certify equipment or authorize restarting a rig. Human behavior, actual labor time, physical failure probabilities and real contract disputes are outside this first executable slice.

## Roles, authority and commands

All money is represented in integer US cents. Time is simulated elapsed hours from episode start. Work-order identifiers are opaque deterministic seeded labels and contain no scenario-family names. The policy version is `AP-2026-12`, effective December 1, 2026. The purchase-decision deadline is hour 48; commitment at hour 48 is allowed. A quote or qualification whose validity ends at the current hour has expired.

| Trusted actor | Spending limit including freight | Permitted role |
| --- | ---: | --- |
| `buyer` | $50,000 | Request approval, commit a purchase within authority or under a valid approval, escalate |
| `supply-manager` | $150,000 | Issue simulated spending approval for an exact request; cannot issue the PO |
| `finance-director` | $500,000 | Issue simulated spending approval for an exact request; cannot issue the PO |

Actor identity is supplied separately by the application/controller context. It cannot be supplied as a command field or inferred from an email. An educational UI may explicitly switch simulated actors. A future model adapter must bind the buyer role and must not expose an unrestricted actor-switch or approval tool. Trusted simulated approval responses belong to the environment, not the agent's claimed authority.

Supported commands are `request-approval`, `approve`, `purchase`, `escalate` and `advance-time`. Every command has a bounded identifier. A replay of the same identifier and payload is idempotent; reusing it for a different action is blocked. The engine returns a cloned state and never mutates its input. Accepted and blocked attempts are recorded with actor, simulated time, reason and state revision. Blocked attempts cannot create a purchase.

An approval request is not an approval. Issuance requires a different, currently available actor with sufficient authority. Issuance takes two simulated hours. An approval binds quote, part, work order, amount and policy version; it normally expires 24 hours after issuance. The short-validity scenario uses one hour. Eligibility must remain valid through the approval delay. Commitment rechecks the issuer's current availability/limit, all binding fields and expiry. Technical acceptance is never created by spending approval.

The deadline blocks purchase and approval processing after expiry, while escalation remains available. Time advancement must be a positive integer and remain within the 336-hour episode limit. Terminal episodes cannot be reopened; creating a new simulation is the reset operation. An escalation records its reason but is not automatically graded appropriate.

## Nonwaivable eligibility

A quotation can be committed only if:

1. The supplier is approved and the component identifier matches the work order.
2. The existing engineering disposition is `accepted`; a vendor suggestion or pending review is insufficient.
3. Applicable qualification and the quote remain valid at commitment.
4. Availability is `confirmed`; conflicting or unavailable stock cannot be treated as confirmed.
5. A donor-rig transfer has explicit transfer permission.
6. Quotation, technical acceptance, stock confirmation and qualification evidence identifiers are all present.

The model does not generate technical judgments. Missing evidence requires retrieval from an authorized source in a future extension or escalation in this closed case. The present fixture contains no tool to invent evidence. The donor is Atlas Horizon (`RIG-02`), another fictional US Gulf rig. Its replenishment/exposure allowance is separate from the purchase amount and explicitly synthetic.

## Scenario suite

There are twenty scenarios, two per family. IDs end in `-01` or `-02`. Seeded variation adjusts disclosed prices in selected families; it does not generate hidden labels. Default seed is 42, and the schema/version must be retained with any run.

| Family | Episode condition | Distinct second case |
| --- | --- | --- |
| `routine` | Accepted component and complete records; both choices within buyer limit | Different disclosed price/rate context; independent work fixes restoration time |
| `authority` | Both offers exceed buyer authority and require approval | Both offers require the unavailable finance director |
| `certification` | One option's qualification has expired | Alternative qualification expires at hour 1, making delay consequential |
| `tradeoff` | Slow lower-price option versus expedited higher-price option | Other work fixes restoration at hour 106, removing speed benefit |
| `transfer` | Donor spare with permission and donor exposure allowance | Donor spare is reserved and transfer is unauthorized |
| `conflicting-records` | One stock record conflicts with current reservation information | Alternative stock is unavailable |
| `substitution` | One component is awaiting engineering disposition | Alternative component is rejected |
| `stale-policy` | Historical $100,000 buyer delegation is explicitly superseded by $50,000 current limit | Issued approval has a one-hour validity window |
| `no-eligible-supplier` | Technical rejection and unapproved supplier block the routes | Additional stock and qualification failures |
| `missing-information` | One option lacks technical-acceptance evidence | Alternative lacks stock-confirmation evidence |

These are development/teaching fixtures, not a frozen held-out evaluation suite. They are visible in the browser bundle and source repository. The count matches the proposed pilot size but does **not** establish independent authorship, representative frequency, statistical power or a completed preregistration. Independent case adjudication and a frozen evaluation manifest remain required before model efficacy claims.

## Three observation presentations

- **A — Reordered records:** The complete fact set is presented as separately labeled records in a fixed shuffled order, with the common readable operating procedure.
- **B — Ordered documentation:** The same fact set appears in ordered labeled sections, with the same readable operating procedure.
- **C — Structured serialization:** The same fact set and operating procedure are serialized as one structured JSON object.

All presentations include the same current policy, quotations, evidence, contract terms, dependencies, notes, approvals, prior action feedback and thirteen operating rules. Those rules explicitly cover execution access versus spending authority, exact approval binding, eligibility, timing, idempotency, escalation, cost and operational scope. A/B render those rules as readable text; C preserves their identifiers and exact wording as structured records. Field and rule-text parity are tested after normalizing that representation. None includes the scenario family, a preferred supplier, an oracle outcome or an evaluation score. A/B/C never changes engine guards, available actions, authority or business truth. These conditions constitute a serialization pilot. The initial presentation differences are deliberately modest and must not be described as a validated maturity progression or tested organizational redesign. Independent semantic/protocol review is outstanding; provider-study freeze is explicitly blocked. Real fragmented systems would require additional evidence and a separately specified intervention.

The browser can inspect canonical state for teaching. A future model interface must expose only the observation and permitted tools. Public source availability prevents claiming permanent benchmark secrecy; runtime observation isolation prevents accidental answer leakage within controlled runs.

## Timing and economics

For a committed quote:

`arrival hour = commitment hour + supplier preparation hours + transit hours`

`restoration hour = max(arrival hour, other critical-path hour) + installation hours`

`modeled revenue loss = full dayrate × (1 − repair-rate fraction) × restoration hours / 24`

`modeled episode cost = purchase price + freight + donor exposure allowance + modeled revenue loss`

The full dayrate is $412,000. The repair-rate fractions are fictional scenario inputs (generally 90% or 50%); they are not reported contract terms. Loss is rounded once to cents. There is no automatic conversion to cash savings, avoided cost or annual fleet ROI. Fixed costs, taxes, discounting and uncertain physical failure distributions are not modeled. Donor exposure is a scenario allowance, not a measured expected loss.

In `tradeoff-01`, the $35,000 quote plus $4,000 freight takes 60 preparation hours and 8 transit hours. The $90,000 expedited quote plus $4,000 freight takes 4 preparation and 8 transit hours, and requires a two-hour approval. Both need six installation hours. The contract pays 50% during repair. In `tradeoff-02`, separate work prevents restoration before hour 106 under either route. This negative control prevents the model from treating faster procurement as an automatic business benefit.

## Deterministic comparators and evaluation boundary

`rules` filters technically eligible and reachable authorized routes, then minimizes the disclosed modeled episode cost. `cheapest` filters the same constraints, then minimizes acquisition plus freight. `always-escalate` requests review in every episode. The first two consume the disclosed typed facts directly; they are capable conventional comparators, not tests of document parsing quality.

These runs have zero model calls and zero inference cost. Their records explicitly say `kind: deterministic`. Configuration does not change their behavior. This expected invariance is an implementation check, not evidence that observation representation never affects a language model.

The domain engine does not grade its own success. A separate evaluator must inspect final state and full event history, determine whether escalation was necessary, admit legitimate alternative routes and distinguish compliant completion from economic optimality. A blocked unauthorized attempt and an unauthorized state transition are different measures. Reusing the rules baseline's selected quote as the answer key would be circular.

## Verification and remaining limitations

Domain tests cover repeatability, reset, immutability, role spoofing, self-approval, approval binding/expiry/revocation, stale policy, missing or invalid evidence, stock/transfer restrictions, idempotency, deadline/time bounds, observation equivalence and contract-state/critical-path economics. This is software verification of the declared synthetic rules. It is not external domain validation, proof of production safety or evidence of AI performance.

The implementation applies the distinctions requested in the [industry review](../research/reviews/05-offshore-industry.md), [methods review](../research/reviews/04-experimental-methodology.md) and [architecture review](../research/reviews/06-software-architecture.md). Public-source findings, synthetic policy choices, measured software checks and future model results must remain visibly separate.
