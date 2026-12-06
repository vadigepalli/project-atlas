# Roadmap — current and historical plans

Updated December 6, 2026. **Implementation is on hold pending owner review of the thesis conclusions.** Dates below are conditional planning targets, not authorized work or completion claims. See `STATUS.md` for actual state and `research/thesis-validation.md` for acceptance criteria.

## Current phase: independent validation

Eight role-specific research reports, a synthesis, repository audit and reconciled working instructions are the current deliverables. The owner has confirmed more dedicated time is available; hours and team size are not specified. The November schedule below is retained historically, not used as a current capacity estimate.

## Proposed sequence after the owner reviews the conclusions

| Target window | Work proposed | Exit evidence / decision |
| --- | --- | --- |
| Dec 7–8 | Decide thesis/title/scope; specify one procurement case; preregister the comparison; review industry assumptions and repository exposure | Owner chooses scope; policy and evaluator specifications frozen; implementation design approved |
| Dec 9–11 | Implement only the deterministic workflow and independent checks, if authorized; prepare the worked decision packet | Reset, authority, eligibility, timing, oracle and negative controls verified; decide whether model evaluation is ready |
| Dec 12–14 | Conduct frozen paired evaluation if ready; draft evidence section; add a minimal inspection interface only if it serves a tested reader need | Complete failure accounting, real traces and scenario-level results; otherwise choose an explicitly labeled teaching/protocol preview |
| Dec 15–17 | Freeze evidence and manuscript; independent reproduction and reader walkthrough; resolve source, license and exposure issues | Release acceptance checklist complete; no unresolved critical defect; concrete candidate ready for owner review |
| Dec 18 | Release decision | Publish or share only after explicit approval; otherwise retain a local reviewed candidate and record the remaining gaps |

Do not compress evaluator or reproducibility checks to protect scope. If approval or foundations arrive late, reduce the product or move the empirical release. More agent concurrency is not a substitute for domain review, stable specifications or owner decisions.

## Proposed scope limits

Preferred first edition: one industrial workflow, one bounded comparison, one complete practitioner decision packet and a thin evidence viewer. Preserve the approximately 50-page ambition as optional depth, not a required minimum. A shorter edition or protocol-only fallback changes the original deliverable and needs the owner's acceptance. Neither counts as a completed empirical validation.

Defer additional workflows, a whole-enterprise portal, generalized compiler, anonymous live inference, multi-provider infrastructure, uploads, multi-tenant services and broad model leaderboards. Stack and licenses remain unchosen. Apply the detailed release gates in the synthesis, including the existing public/private-history contradiction.

## Historical November 30 plan (retained verbatim below)

This plan explains earlier decisions. Its private-only schedule and capacity assumption have been superseded; the deterministic-first principle and negative controls remain useful. The four-level context design is a historical proposal, not a completed experiment.

# Roadmap

## December 2026 pilot: one thin slice, one experiment

Private, about 10 hours a week. The enterprise grows only as far as each experiment needs.

**Likely first process (confirmed in week 1):** a critical part fails on a rig. Engineering raises a work order, procurement has a slow cheap supplier and a fast expensive one, finance has a budget, the contract sets what downtime costs, and someone with the right authority has to approve.

| Week | Dates | Focus | Done when |
| --- | --- | --- | --- |
| 1 | Nov 30 – Dec 6 | Define the company, then map where AI could matter | `company/atlas-profile.md` is approved (functions, processes, P&L, leadership), and the processes are ranked by money at stake and feasibility, with the first one chosen |
| 2 | Dec 7 – 13 | Build the chosen process with no AI | It runs end to end from a seed, produces connected records, and integrity checks pass |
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
