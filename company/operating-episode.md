# Operating episode specification — version 1

December 6, 2026. Owner-authorized local teaching implementation for *The Enterprise, Reworked*. This is an explicit synthetic extension to the unchanged approved Atlas profile. It is not an industry-validated digital twin, an observed AI result or a change to the procurement B/C study.

## What is executable

The company can be examined under three starting arrangements. A user restores an asset, changes the arrangement or purchases a reserve, faces a second checkpoint, and chooses a further investment before a third checkpoint. The same asset, component, supplier quotations, physical conditions and event calendar apply across starting designs. Cash outlays, settled purchase commitments, inventory, service exposure, review effort and unresolved exceptions persist between decisions.

Three checkpoints occur at hours 0, 240 and 480, inside a 720-hour illustrative operating period. This is a bounded sequence, not a forecast of a typical month. The five interface stages represent three business decisions:

1. **Restore operations:** choose a purchasing route or escalate. Purchasing authority and technical eligibility are separate checks.
2. **Change recurring work:** retain the arrangement, install conventional coordination, add assumed assistance, change coordination and scoped authority, or reserve a component. Then face the recurrence and choose a route again.
3. **Allocate investment:** hold, change the arrangement, fund engineering capacity or reserve a component. The third checkpoint executes the declared continuation policy and closes the period.

The initial $2,000,000 cash balance is an episode budget, not corporate cash from the company profile. All names and transactions remain fictional. Only Atlas Meridian and the accepted component in the original procurement example are used; no real purchasing, engineering or operational system is connected.

## Starting operating designs

| Parameter | Existing | Assisted existing work | Redesigned work |
| --- | --- | --- | --- |
| Coordination | Sequential functional handoffs | Same handoffs with assumed assisted preparation | Shared incident queue |
| Elapsed preparation per disruption | 8 h | 4 h | 1 h |
| Active human review per disruption | 60 min | 45 min | 30 min |
| Buyer limit for this exact scope | $50,000 | $50,000 | $100,000 |
| Manager approval delay above buyer limit | 2 h | 2 h | 2 h |
| Initial setup cash | $0 incremental | $12,000 | $40,000 |
| Incremental support per scheduled checkpoint | $0 | $1,000 | $2,000 |
| Transition elapsed time on first affected disruption | 0 h | 0 h | 12 h |

Every number in this table is a teaching assumption. No model generated a packet and no human review duration was measured. An “assisted” label does not establish improved accuracy, reliability or economics. Existing common overhead is excluded from incremental cash while human effort is shown separately.

Redesigned authority is a fictional finance-director-signed delegation limited to the accepted component and the three named OP-WO-1/2/3 work orders in this period, under each current policy. This is standing scoped delegation, not reuse of a one-order purchase approval. The buyer cannot self-grant the limit. The amount is not a waiver of qualification or permission to restart. Switching arrangements is an explicit user choice that records a fictional director-authorized change and its costs; no real authorization occurs.

A **shared queue with conventional rules** is an additional redesign choice, not a fourth baseline or measured intervention: $18,000 setup, 2 preparation hours, 50 review minutes, $500 support per future checkpoint, and 4 transition hours on the next disruption. It preserves the ordinary $50,000 buyer limit and has no assistance correction burden. This allows ordinary software to be considered within the same enterprise episode.

## Common incident facts and equations

The procurement fixture is cloned from `tradeoff-01` at seed 42, with the existing procurement guard reused. Its approved source is not modified. The clone receives this teaching layer's policy, physical condition and work-order identifiers.

| Fact | Declared value |
| --- | --- |
| Economy supplier price including freight | $39,000 |
| Economy preparation + transit | 60 + 8 h |
| Expedited supplier price including freight | $94,000 |
| Expedited preparation + transit | 4 + 8 h |
| Component installation | 6 h |
| Full contract dayrate | $412,000/day |
| Repair rate fraction | 0.5 |
| Revenue exposure rate | $206,000/day |
| Original manager purchase limit | $150,000 |
| Purchase approval validity | Original engine: 24 h |
| Procurement decision deadline | Original engine: 48 h |

Elapsed preparation is design handoff time + pending transition time + any scenario-specific assistance correction. Manager approval follows preparation only when required. All elapsed inputs are whole hours. A trusted simulated manager issues an exact purchase approval; the buyer executes the purchase. The original eligibility and approval-binding logic is not replaced by a string label.

For a supplier purchase:

`arrival = preparation + applicable manager approval delay + supplier lead + transit`

`unavailable hours = max(arrival, independent repair hours) + installation`

`modeled revenue exposure cents = round(unavailable hours × 41,200,000 × 0.5 ÷ 24)`

Each receipt also exports `componentReadyHours` and `otherRepairHours` as elapsed hours from that event, so dependency diagrams use typed facts rather than parsing explanatory prose. Component readiness is the supplier arrival time or the actual reserve ready/wait/handling time. An escalated event has null component readiness but retains its stated other-repair duration. A no-disruption checkpoint has null values for both; neither should be drawn as completed work.

The simulated restoration date assumes a separate qualified operational release after all stated dependencies are satisfied. That assumption is visible in every restoration receipt. Procurement completion itself does not grant operational authority. Explicit technical/operational inspections, uncertainty in transport, customer disputes and actual collection timing are outside this version.

Human review minutes are accumulated separately. They are neither additional elapsed time on top of the stated preparation nor cash saved. Adding both as time would double count; multiplying review minutes by wages would still not establish cash savings.

## Cash, commitments and inventory

This bounded model assumes supplier invoices settle immediately at commitment. Therefore accepted purchase orders contribute directly to purchase cash outlays; there is no separately unpaid liability. The period does not model revenue collection, opening corporate working capital or tax. Displaying remaining episode cash as enterprise profit would be incorrect.

`cash spent = purchase outlays + setup + support + engineering-capacity outlay`

`remaining episode cash = opening episode cash − cash spent`

A reserve purchase costs $39,000 and creates one inventory asset at book value. It arrives 68 hours after ordering. The model records an absolute ready time per unit. A later release waits until both preparation and physical availability are satisfied, adds 2 hours local handling, rechecks current qualification and then joins the same restoration dependencies. A spare ordered at hour 240 cannot be available at hour 240.

Using the spare removes one unit and $39,000 book value from inventory and adds the same amount to consumed inventory. It does **not** create a second purchase payment. Unused units remain inventory at the end; no liquidation value, depreciation, carrying charge or inventory ROI is assumed. If a participant wants those consequences, they must identify additional facts and amend the model rather than treat the current simplified ledger as complete.

`purchase outlays = incident purchase receipts + $39,000 × (remaining units + consumed units)`

`purchase-order count = incident purchases + reserve orders`

A conventional or assisted model change charges the full new setup amount when its actual installed arrangement changes. Prior setup is sunk and is not refunded. Selecting the already installed arrangement does not charge setup twice. A new transition delay applies at the next actual disruption, including an unresolved earlier disruption, rather than inventing work at a quiet checkpoint. Recurring support remains payable at every checkpoint, including quiet ones.

## Adverse conditions

| Condition | Exogenous change | What it can reveal |
| --- | --- | --- |
| Delivery sets the pace | Independent repair is 4 h; all three disruptions occur | Coordination or authority can affect restoration under the assumed timing |
| Another repair controls restoration | Independent repair is 100 h at each event | Faster purchasing can leave service unchanged while setup/support consume cash |
| Assistance creates checking work | Each assisted disruption adds 10 elapsed hours and 120 review minutes | Assistance can worsen effort and restoration; conventional coordination is an alternative |
| Expected recurrence never comes | Only the first disruption occurs | Preparation, support and unused stock can fail to earn their cost |
| Recurring qualification gap | Second-checkpoint qualification is absent for the component; it becomes available at the third checkpoint | Authority and inventory cannot manufacture evidence; escalation carries real unresolved consequences |

At a checkpoint with no new disruption, an existing unresolved exception still needs attention. The system does not manufacture a new failure or erase a prior one. An escalation keeps the single asset unavailable for the 240-hour interval to the next checkpoint. Exposure is counted for that interval once, and the open exception carries forward. A later legitimate restoration closes it. If still unresolved at the final checkpoint, the remaining interval to hour 720 is counted and the exception remains open at period close.

A qualification gap applies to a stored component as well as a supplier purchase. The user's later investment cannot waive it. The third-checkpoint availability of qualification is an exogenous common event, not a benefit assigned to AI or organizational redesign.

## Investment and continuation policy

- **Hold:** retain the installed arrangement; no new setup.
- **Conventional coordination:** install the shared-queue option if not already installed.
- **Assistance:** switch to the assisted existing-work preset if it is not already installed. This can restore the ordinary approval boundary and does not preserve every feature of the redesigned preset.
- **Engineering capacity:** spend $60,000 on a fictional qualified team; the third event's independent repair is capped at 60 hours. It has no timing benefit when that repair already takes fewer than 60 hours. This is a declared synthetic capacity assumption, not a capital appraisal or transferable staffing estimate.
- **Reserve:** buy another component at its declared price and record its arrival time.

The third event uses qualified available/reserved inventory first (waiting for its recorded arrival), then the most recent accepted supplier-route choice. If none exists, it uses the expedited route with required authority. Current missing qualification produces escalation. This continuation rule is shown as a modeling choice; it is not a model-generated recommendation or a proven optimal policy.

## Comparing the designs

`compareDesigns` runs all three presets from the same starting budget and scenario under one declared purchasing policy: economy or expedited when qualified, escalate a qualification gap, retain the preset at redesign, hold additional investment. Initial and support costs still differ according to the explicit design assumptions. No look-ahead optimizer chooses a favorable route for one design.

The standardized comparison is separate from the user's session, which may contain different choices. Report side-by-side dimensions rather than rank by a single total score. Model uncertainty is not statistical confidence: the implementation supplies declared adverse cases, not a calibrated outcome distribution.

Under the default expedited policy and common delivery-critical condition, the three designs produce 84, 72 and 69 total unavailable hours and $282,000, $297,000 and $328,000 cash outlays, respectively. These are reproducible arithmetic outputs of the table above, **not observed business or AI results**. In the independent-repair condition all three produce 318 unavailable hours. In the checking-heavy condition the assisted preset produces 102 hours versus 84 for existing work. With no recurrence, redesigned work takes 31 hours for the opening event versus 28 for existing work and retains higher setup/support outlays. The preferred intervention is therefore not guaranteed by the “redesigned” label.

## Trace, replay and invalid decisions

The typed engine is in `src/operating/`; `createEpisode` creates the initial state, `decisionOptions` exposes finite choices, and `applyEpisodeDecision` advances one choice. Invalid stage choices, identifier collisions, forged authority fields and purchases without adequate authority are blocked. Repeating the identical command identifier/choice is idempotent. Blocked attempts remain in the event and decision history. Each JSON-serializable input is capped at 2,048 characters and each episode at 100 recorded decisions; oversized input or a new decision beyond the cap throws before mutation, so the UI can offer export/reset. An exact duplicate remains idempotent at the cap.

Exports include the initial design/scenario, exact accepted and rejected inputs, result and synthetic-evidence label. Replay reconstructs from inputs using the current version; imported balances or trace claims are never used as operating authority. A supplied result that disagrees with reconstruction is rejected. These are local educational interfaces, not an authentication system for actual enterprise users. Future changes to semantics require a new replay version or explicit migration.

## Checks and remaining limits

Meaningful tests verify the shared physical outcomes, contrary results, spending/qualification boundaries, delayed spare availability, inventory consumption, support costs, sunk setup, engineering-capacity scope, idempotence and replay tamper rejection. Independent adversarial tests and root audit add separate verification. Tests establish the declared simulator's behavior; they do not establish offshore fidelity or reader effectiveness.

The original procurement engine, evaluator, experiment protocol, candidate design and approved profile remain unchanged. This layer does not run the B/C research study, add a live model provider or produce empirical evidence. Future work includes domain adjudication, usability/learning assessment, richer operational-release records, uncertainty calibrated from authorized evidence, and additional connected episodes justified by the business questions.
