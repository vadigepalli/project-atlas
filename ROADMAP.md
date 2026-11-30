# Roadmap

## December 2026 pilot: one thin slice, one experiment

Private, about 10 hours a week. The enterprise grows only as far as each experiment needs.

**The slice:** a critical part fails on a rig. Engineering raises a work order, procurement has a slow cheap supplier and a fast expensive one, finance has a budget, the contract sets what downtime costs, and someone with the right authority has to approve.

| Week | Dates | Focus | Done when |
| --- | --- | --- | --- |
| 1 | Nov 30 – Dec 6 | Understand the business and specify the slice | The owner can explain how a drilling contractor makes and loses money, and the slice spec (entities, rules, who can approve what) is agreed |
| 2 | Dec 7 – 13 | Build the slice with no AI | The scenario runs end to end from a seed, produces connected records, and integrity checks pass |
| 3 | Dec 14 – 20 | Context experiment | 50 scenarios with simulation-computed answers run across four context levels on the same model, with a results table |
| 4 | Dec 21 – 27 | Write up and decide what is next | A private draft post of the finding, a retrospective, and a January backlog |

Dec 28 – 31 is buffer.

### The context experiment

Same model, same scenarios, four levels of context:

- A: company documents only
- B: A plus who is asking (role, authority, budget)
- C: B plus how the workflow actually runs
- D: C plus past decisions and what is happening right now

Scenarios include cases where extra context is stale, irrelevant, or should not change the answer. Measured: decision accuracy, policy compliance, cost and latency.

## 2027

Weekly cadence of one question, one build, one number, one takeaway, all against Atlas. The backlog of 52 tool ideas and the 96-process catalog in `private/PROJECT_GENESIS.md` are sources of ideas, not commitments. January's plan is set in week 4.
