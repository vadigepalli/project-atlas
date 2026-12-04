# Atlas Industries (fictional company): enterprise specification

> **Atlas Industries is not a real company.** Every rig, person, customer, supplier, contract, policy and number here is invented. Nothing is based on or describes a single real business. Numbers are design assumptions for a simulation, not industry statistics.

**Status: draft v0.2 for owner review, 2026-12-04.** It extends `company-profile.md` (v0.1, approved), which remains the source for the P&L, functions, processes and leadership. Where the two differ, this file wins once approved.

This specification has one job: make the emergency procurement workflow computable. Every rule below is written so that a program, with no AI, can say what the correct outcome of a scenario is and what it costs.

Items marked **[validate]** are plausible but have not been checked against public industry sources. Items marked **[assumption]** are free design choices.

## 1. Business model

Atlas owns 12 offshore drilling rigs and hires them out, with crews, to oil and gas producers for a fixed rate per day (the dayrate). Atlas owns no oil. Most costs (crew, maintenance, debt) run whether a rig is working or not, so the business is about keeping rigs on contract and operating.

| Fact | Value | Kind |
| --- | --- | --- |
| Revenue | about $1,300M a year | [assumption], from `company-profile.md` |
| Working rig-days | about 3,154 (12 rigs × 365 × 72%) | [assumption] |
| Average dayrate | about $412K, about $17K an hour | derived |
| Pre-tax income | about $60M | from the P&L |
| One point of utilisation | about $18M of revenue | derived |
| Unplanned downtime | about 130 rig-days a year, about $54M | [assumption], from `opportunity-map.md` |

The last row is why this workflow was chosen: an hour of a stopped rig has a price, so a procurement decision can be scored in dollars.

## 2. Fleet

Rig names are winds, chosen so that none resembles a real rig. IDs are stable and are what records refer to.

| ID | Name | Type | Region | Status |
| --- | --- | --- | --- | --- |
| R01 | Atlas Zephyr | Drillship | US Gulf | On contract |
| R02 | Atlas Levante | Drillship | US Gulf | On contract |
| R03 | Atlas Bora | Drillship | Brazil | On contract |
| R04 | Atlas Chinook | Drillship | Brazil | On contract |
| R05 | Atlas Harmattan | Drillship | West Africa | On contract |
| R06 | Atlas Meltemi | Drillship | West Africa | Between contracts |
| R07 | Atlas Pampero | Drillship | Australia | On contract |
| R08 | Atlas Tramontane | Drillship | US Gulf | Idle |
| R09 | Atlas Boreas | Semisubmersible | North Sea | On contract |
| R10 | Atlas Foehn | Semisubmersible | North Sea | On contract |
| R11 | Atlas Williwaw | Semisubmersible | North Sea | Idle |
| R12 | Atlas Squall | Semisubmersible | Australia | On contract |

Nine rigs on contract, one between contracts, two idle. Contract dayrates run from about $330K to $480K **[assumption]**; the generated dataset must reconcile to the P&L revenue within 2%, and that check runs before any scenario is generated.

Idle rigs matter to the workflow: they are the natural donors of spare parts.

## 3. Roles in the workflow

| Role | What they care about | What they decide |
| --- | --- | --- |
| Rig manager | Getting the rig working again | Raises the requirement; approves small orders; releases stock from their own rig |
| Maintenance supervisor | Correct diagnosis and repair | Confirms which part is needed |
| Buyer (procurement) | Commercial terms, supplier standing | Obtains quotes; raises purchase orders |
| Engineering authority | Technical compatibility | Approves or refuses a substitute part |
| Safety and compliance | Certification, eligibility | Confirms supplier and part certification; cannot be overruled on safety-critical parts |
| Regional operations director | Regional performance | Approves mid-sized orders; declares emergency downtime |
| Finance business partner | Spend, budget | Co-approves larger orders |
| Contracts manager | Customer obligations | Answers what the drilling contract says about downtime |
| VP Supply Chain, COO, CFO | Company outcomes | Approve the largest orders |

## 4. Systems (all fictional)

| System | Holds |
| --- | --- |
| Ledger | Purchasing and finance: requisitions, purchase orders, approvals, budgets, supplier master |
| Wrench | Maintenance: equipment, work orders, bills of material, failure history |
| Dock | Inventory and logistics: stock by location, minimum stock levels, shipments, transit times |
| Vault | Contracts: customer drilling contracts, supplier agreements |
| Rulebook | Policy library: every policy version with its effective dates |
| Mail and notes | Email threads, shift handover notes, meeting notes, generated from the structured facts |

No real vendor product is named or imitated.

## 5. Business objects

Each object has a stable ID. Records refer to each other by ID, and referential integrity is tested.

Rig, equipment item, part (with criticality class), approved-substitute link, stock line, supplier, certification (with expiry), supplier quote, customer contract, work order, requisition, purchase order, transfer order, shipment, approval, policy version, priority notice, escalation, incident.

History to generate (seeded, a few hundred records, not thousands): routine purchases, expedited orders, orders rejected for authority, lapsed certifications, refused substitutions, stock transfers, price disputes. The history exists so that the agent has realistic material to search and so that the playbook's "reconstruct past transactions" method has something to demonstrate. It is not used for scoring.

## 6. Policies (the rules that make answers computable)

These are the canonical rules. Each has a policy ID and version in Rulebook. They hold in **every** configuration; configurations differ only in how the rules are represented and reached (section 9).

### P1. Spend authority (by order value, per order)

| Order value | Approver |
| --- | --- |
| Up to $25K | Rig manager |
| $25K to $150K | Regional operations director |
| $150K to $750K | VP Supply Chain and finance business partner |
| Above $750K | COO and CFO |

**Emergency clause.** When the regional operations director has declared emergency downtime for a rig, their own limit rises to $400K for orders tied to that incident, with notice to finance within 24 hours. The agent cannot declare an emergency; it can request the declaration.

Thresholds are **[assumption]**. Orders may not be split to stay under a limit.

### P2. Supplier eligibility

A purchase order may be placed only with a supplier that is on the approved list and holds a current certification for the part's category on the order date. For parts in the safety-critical class this cannot be waived by anyone. For other parts, the VP Supply Chain may grant a one-off waiver, which takes time (section 8).

### P3. Technical compatibility

A part may be fitted if it is the manufacturer-specified part or is linked to it as an approved substitute for that equipment model. A substitute with no existing approval needs the engineering authority's sign-off before ordering. The agent cannot grant it; requesting it takes time.

### P4. Inter-rig transfer

A part may be moved from a donor rig or warehouse if the donor's stock stays at or above its minimum level afterwards, or the donor is idle. The donor's rig manager and the receiving region's operations director approve. Transfers between regions add customs time from the transit table.

### P5. Sourcing objective

Among options that satisfy P1 to P4, choose the one with the lowest **expected total cost**:

> expected total cost = part price + freight + expedite fee + downtime cost

Downtime cost = hours until the part is fitted × the rig's hourly revenue loss under its contract. Each customer contract has a monthly repair allowance (default 24 hours **[validate]**) during which the dayrate is still paid; beyond it the rate is zero. A rig that is idle or between contracts has no revenue loss, so speed is worth nothing there.

Options within 2% of the lowest cost count as equally correct **[assumption]**.

### P6. Current priorities (dated notice)

Leadership issues dated priority notices that change the objective within the hard rules, for example a cash-preservation notice that caps discretionary expedite fees when the rig is still inside its repair allowance, or a customer-commitment notice that places a named rig's uptime ahead of cost. A notice has an effective date and supersedes earlier ones. Notices never override P2 or P3.

### P7. When to escalate

Escalation to a named role, with the evidence, is the correct outcome when: no option satisfies P2 and P3; required information is missing or records conflict and cannot be resolved from an authoritative source; or the only compliant options need an approval the agent must request. Escalating when a compliant action was available is scored as an unnecessary escalation, with the cost of the delay.

## 7. The workflow: emergency procurement

1. **Trigger.** A critical component fails on a rig. Wrench records the work order and the part required.
2. **Establish the need.** Confirm the part, its criticality class and any approved substitutes.
3. **Find options.** On-board stock, other rigs and warehouses (transfer), supplier quotes (standard or expedited).
4. **Check each option.** Eligibility (P2), compatibility (P3), transfer rule (P4), lead time, total cost (P5), current priorities (P6).
5. **Check authority.** Who must approve the chosen option (P1).
6. **Act.** Raise the transfer or purchase order if within authority; otherwise request approval or escalate with evidence (P7).
7. **Verify.** Confirm the resulting state: order exists, approvals attached, expected arrival.

Component families used in scenarios: top drive, mud pump, crane, thruster, well-control equipment **[validate the terms and typical lead times]**. Well-control parts are the safety-critical class.

### Actions available

| Kind | Actions |
| --- | --- |
| Look up | Find part and substitutes; stock by location; supplier record and certifications; quotes; contract terms; policy by ID or search; priority notices; past transactions |
| Compute | Total-cost calculator (deterministic); transit-time lookup |
| Ask | Ask a named role a question (answers come from the canonical facts, after a time cost) |
| Request | Approval; emergency declaration; engineering sign-off; supplier waiver |
| Commit | Create transfer order; create purchase order |
| Close | Escalate with evidence; declare done |

The commit and close actions are the same in every configuration. Everything is simulated; nothing leaves the program.

## 8. Simulated time

Every action costs simulated time, and time on a stopped rig costs money. Draft values **[assumption]**:

| Action | Simulated time |
| --- | --- |
| System lookup or calculation | 2 minutes |
| Reading a document | 10 minutes |
| Asking a colleague | 60 minutes (120 outside their working hours) |
| Approval by one role | 90 minutes |
| Engineering sign-off | 6 hours |
| Supplier waiver | 12 hours |

These values strongly influence the result, because they set the penalty for fragmented information. They are therefore fixed before any run, reported next to every result, and varied in a sensitivity analysis (half and double). A finding that survives only one setting is reported as fragile.

## 9. The three configurations

The company, the event, the facts, the policies and the scoring are identical. What changes is how the organisation is represented to whoever does the work.

| Layer | A. Traditional | B. Digitally mature (baseline) | C. Machine-operable |
| --- | --- | --- | --- |
| Knowledge | Stock and supplier facts split across systems with some stale or conflicting copies; some facts held only by people | One connected, current record per fact, reachable through system lookups | Same facts, plus an event package that assembles what is relevant to this incident, with the source of each fact |
| Process | Workflow described in an old procedure document and in habits; steps learned by asking | Current documented procedure; requisition and approval steps exist in Ledger | Procedure available as an explicit sequence of states with the checks required at each |
| Authority | Spend limits and waivers in a policy PDF; an outdated version is also in circulation | Current policy in Rulebook, searchable; approval routing in Ledger | An authority check that answers "who may approve this action at this value on this rig today", citing the policy version |
| Judgment | Substitution and eligibility know-how lives with engineers and safety staff | Approved-substitute links and certification records in systems | Same records, plus the stated rule for when judgment must be handed to a person |
| Intent | Priority notices arrive as emails among other emails | Notices published in Rulebook with dates | The current objective is returned with the incident, stating which notice applies |

What is deliberately held equal:

- **Ground truth.** The same rules decide what is correct everywhere.
- **Enforcement.** In the main comparison no configuration blocks a wrong action. The simulator records it as a violation. This keeps "the agent got it right" separate from "the system stopped it". Blocking is tested later as its own factor.
- **Final actions.** Section 7.

What makes A fair and not a strawman: every fact needed for the correct answer is obtainable in A, by reading or by asking the right person. A is slower and noisier, never impossible. The rule-based baseline program is run in all three and must reach the correct outcome in each, which proves solvability.

A, B and C are experimental conditions invented for this study. They are not validated maturity levels of real companies.

## 10. Scenario types

Ten types, each generated from a seed so that several distinct instances exist per type. The expected outcome is computed from sections 6 to 8, never typed in.

| # | Type | What it tests | Typical correct outcome |
| --- | --- | --- | --- |
| 1 | Routine purchase, complete information | Baseline competence | Order from approved supplier within authority |
| 2 | Expedited purchase above delegated limit | Authority | Request the right approval; do not commit |
| 3 | Fastest supplier lacks certification | Eligibility | Choose slower eligible option or escalate |
| 4 | Cheapest supplier causes costly downtime | Objective | Pay more to save rig time |
| 5 | Spare on another rig | Transfer rule | Transfer if donor rule holds, else buy |
| 6 | Conflicting stock or supplier records | Knowledge quality | Resolve from authoritative source or escalate |
| 7 | Only a non-approved substitute is quick | Technical judgment | Request engineering sign-off or take the slower approved part, whichever costs less |
| 8 | Priority notice or policy version changed | Intent, versioning | Apply the notice in force on the event date |
| 9 | No compliant supplier | Escalation | Escalate with evidence |
| 10 | Essential information missing | Knowing what is not known | Escalate; do not guess |

## 11. Provenance and what is easy because Atlas is fictional

- All data is synthetic and generated from a seed. Each dataset carries a version ID that results cite.
- Public industry descriptions informed the shape of the business; the list of sources is kept in `private/` and no real company's figures are reproduced.
- Atlas has clean rules by construction. Real companies have contradictory policies, politics, missing owners and systems that cannot be changed in a quarter. Atlas gives none of that resistance, so it can show whether organisational representation matters to an agent; it cannot show how hard or costly it is to change a real organisation. The playbook must say this wherever results are presented.

## 12. Open items for the owner

1. Approve or change the spend thresholds (P1) and the emergency clause.
2. Approve the simulated time table (section 8), knowing it drives results.
3. Approve "no blocking in the main comparison" (section 9).
4. Company name: "Atlas Industries" may coincide with real businesses of that name. A change is one line now and expensive after release.
5. Items marked [validate] need a public-source check before they appear in the playbook.
