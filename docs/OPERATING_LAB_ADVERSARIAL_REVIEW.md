# Independent operating-lab implementation review

December 6, 2026. Separate AI adversarial reviewer; not the engine, UI or paper author. This is software and representation review, not independent human domain validation. Reviewed the operating implementation in progress on `codex/atlas-operating-lab`, the design brief, existing procurement controls and new paper/UI. No private archive or source book content was read. No model call or external action occurred.

## Disposition

**Conditional go for continued local owner review.** The connected simulation has real state transitions and transparent comparisons, with adversarial conditions that defeat a universal redesign winner. Two initially identified defects were corrected and independently rechecked. The replay-history bound and the UI/policy clarifications below remain integration followups at this report's cutoff. Final browser/visual QA is the coordinator's separate responsibility.

## Corrected findings and evidence

### F1 — Reserved stock could be used before delivery

After an opening escalation, the clock reached hour 240. Reserving a component then promised 68-hour delivery, yet the initial implementation consumed it at the same checkpoint and restored service in 16 hours. The same problem occurred when reserving at hour 480 after a qualification escalation.

The author added explicit `inventoryReadyAtHours`, waits for delivery before local handling/installation, consumes the ready-time entry and exposes the resulting timing equation. Independent regressions now confirm restoration cannot precede order time + 68 delivery hours + 6 installation hours; the first reproduction now takes 76 hours. This correction matters to the economic and persistent-state promise, not just presentation.

### F2 — Rejected malformed input could not replay

A decision containing a valid id/choice plus an unauthorized extra field was blocked. The original export stripped the extra field, so replay converted the rejected attempt into a valid action and disagreed with the exported result.

The author now preserves the original input in each recorded decision and exports it for reconstruction. Independent tests verify rejected extra-field input replays and forged exported balances are rejected. Replay reconstructs decisions rather than importing balances as authority.

## Remaining integration followups at cutoff

### F3 — Export and replay history limits differ

A direct probe of 101 rejected unavailable choices exported successfully, then replay failed with “Unknown or oversized replay format.” The replay limit is 100 while apply/export initially allow longer histories. This was sent to the engine author. Bound histories consistently or make the export/replay contract explicitly handle that boundary. Ordinary finite episode paths do not encounter it, but repeated rejected actions are available to users.

### F4 — Carry-forward delegation needs precise scope

The initial wording described director delegation for the current work order/policy; later scheduled events generate new work orders/policies and retain the larger buyer limit. The implementation may legitimately assume a standing episode-wide delegation, but that must be said explicitly, or reissuance must be recorded. Do not imply that an approval for one purchase authorizes another. The underlying procurement approval checks remain intact. Sent to the engine author for clarification.

### F5 — Three interface descriptions need alignment

Sent to the UI author:

- Inventory counts include owned/reserved stock still in transit. “Available spare inventory” should distinguish availability from ownership and show ready times.
- Support is charged per scheduled checkpoint, including quiet checkpoints. The assumptions table should use that wording rather than “per event.”
- Before the investment decision, state that the last scheduled checkpoint uses stock first, otherwise the last successful economy/expedite route under current controls. This is an authored carry-forward policy, not a new user choice or model learning.

These are expectation/provenance corrections. They should be rechecked in the final integrated interface.

## Independent checks completed

`tests/operating-adversarial.test.ts`: **10 passed**, zero failed after the lead-time and replay-payload fixes. `npm run typecheck` passed at the review point. `git diff --check` passed. No browser or human session result is claimed by this reviewer.

The tests independently calculate expected timing/cash, challenge adverse conditions, check paid/consumed/unused stock, enforce current qualification after delegation, preserve escalation downtime, prevent premature delivery, check duplicate IDs and unavailable choices, reconstruct rejected inputs and reject forged replay results. The final property walk covers **3,360 completed valid-choice paths** across three starting designs and five conditions. It checks cash reconciliation, stock value, nonnegative balances, monotonic event times, the period bound and deterministic full-state replay. This is finite implementation coverage, not 3,360 independent business cases.

Hand-calculated examples under the same expedited purchasing policy:

| Condition | Existing | Assisted | Redesigned |
| --- | --- | --- | --- |
| Critical-path unavailable hours | 84 | 72 | 69 |
| Critical-path cash spent | $282,000 | $297,000 | $328,000 |
| Physical-bottleneck unavailable hours | 318 | 318 | 318 |
| Heavy-checking unavailable hours | 84 | 102 | 99 |
| Heavy-checking review minutes | 180 | 495 | 450 |

The $412,000 daily contract rate and 50% downtime fraction imply $206,000/day conditional exposure; each event rounds its exposure to cents before aggregation. An initial reviewer assertion rounded only the aggregate and differed by one cent; the test was corrected to the declared transaction-level convention. This was a test expectation correction, not an engine defect.

In a quiet period, two prepaid unused spares remain inventory at $78,000 book value; cash is still spent. Consuming a spare does not pay again, and a later event cannot reuse the same unit. Cash and modeled revenue exposure remain separate. No aggregate score is used.

## Limits

Timing, active human effort, migration, support and delegation effects are authored synthetic assumptions. The controls and calculations do not establish actual AI performance, organizational adoption, offshore safety, reader learning or real ROI. The fixed 30-day episode, finite redesign choices and one operating story are a bounded implementation of the broader ambition. Existing procurement scientific arms, planned model study and original manuscript remain separate. The paper should continue to name this boundary rather than generalize from successful simulated runs.

## Coordinator integration recheck — December 6

After the independent report's cutoff, F3 was corrected by bounding both command payloads and recorded histories before mutation: 100 decisions remain exportable/replayable, a further new command fails explicitly, and exact duplicate commands remain idempotent. The author added a focused regression; the coordinator ran all 84 unit tests, including it and the independent 3,360-path sweep, successfully. F4 wording now identifies a standing director-approved delegation for the component and all three named work orders, while one-purchase approvals remain bound by the unchanged procurement engine.

F5's initial interface fixes distinguish owned/in-transit stock from arrived units, state support charges per scheduled checkpoint including quiet periods, and disclose the final checkpoint's automatic route. Those descriptions must survive the subsequent product design pass and final browser checks. This addendum records coordinator verification, not a new independent-review verdict.

The dependency diagram requested structured readiness fields rather than inferred values from display prose. Receipt fields now expose component readiness and the independent repair path, with null values for quiet/no-readiness cases. Focused tests cover supplier, late spare, escalation and quiet semantics.
