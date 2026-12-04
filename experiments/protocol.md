# Experiment protocol: does the organisation change what the same model achieves?

**Status: draft v0.1 for owner review, 2026-12-04. Nothing has been run. There are no results.**

This file becomes the pre-registration once approved: it is committed, and its commit ID is quoted in every result. Changes after the first evaluated run are listed in a change log at the bottom, with the reason.

Company, rules and scenario types are defined in `atlas/enterprise-spec.md`.

## 1. Question

Holding the model, the technical harness, the business facts and the rules fixed, does the way the organisation is represented change the business outcome of an emergency procurement?

The comparison is like giving the same new hire the same problem at three versions of the same company: one where knowledge is in people's heads and old PDFs, one with tidy connected systems, and one where rules and priorities can be asked for directly.

## 2. Hypotheses (written before any run)

| ID | Hypothesis | What would contradict it |
| --- | --- | --- |
| H1 | Correct-outcome rate differs across configurations for the same model, with C ≥ B ≥ A | No difference, or B ≥ C, beyond scenario-level noise |
| H2 | The gap between B and C is concentrated in authority, intent and escalation scenarios (types 2, 8, 9, 10), not in routine ones | The gap is uniform, or sits in routine scenarios |
| H3 | Cost per correct outcome, including simulated downtime, is lowest in C | B or A is cheaper per correct outcome |
| H4 | The B-to-C gap shrinks as the model gets stronger | The gap is flat or grows with model strength |
| H5 | A rule-based program matches or beats every agent on scenarios whose answer is fully computable (types 1 to 5) | Agents beat it there |

H4 and H5 are stated in the direction least flattering to the thesis on purpose. If H5 holds, the honest conclusion for those scenario types is "write the rules as software and skip the agent", and the playbook says so.

## 3. Stages

Each stage is useful alone. Later stages are attempted only if the earlier one is finished and checked.

### Stage 0. The company without AI (no model, no API key, no cost)

- Seeded generator for the Atlas dataset; integrity checks (references resolve, P&L reconciles, dates and authority are consistent).
- Scenario generator: 10 types × 2 instances = 20 scenarios.
- Solver that computes the expected outcome and its dollar cost for each scenario from the rules.
- Rule-based baseline program that works through the same tool surface as an agent would, in A, B and C.
- Scorer.

Exit test: the baseline reaches the computed outcome on all 20 scenarios in all three configurations (this proves A is solvable), the scorer rejects a set of deliberately wrong runs, and a full reset reproduces identical numbers from the seed.

### Stage 1. Minimum release experiment

20 scenarios × 3 configurations × 1 pinned model × 3 repeats = **180 runs**.

Tests H1, H2, H3. This is the smallest experiment that can answer the question.

### Stage 2. Model tiers

Add one smaller and one stronger model: 20 × 3 × 3 models × 3 repeats = 540 runs in total. Tests H4.

### Stage 3. Layers one at a time

Start from B and upgrade a single layer to its C form (authority only, intent only, knowledge only). Add one condition in which wrong actions are blocked instead of recorded. This is what permits a sentence such as "explicit authority accounted for most of the gain"; without it, C is described only as a bundle.

For 18 December, Stage 1 is the commitment. Stages 2 and 3 are attempted in that order if time and budget allow.

## 4. What is held fixed

- Model identifier and parameters (recorded exactly; temperature at the provider default unless stated).
- The agent loop, system prompt and tool-calling format. One prompt for all configurations. It describes the role and the goal and contains no policy content; policy must come from the environment.
- Business facts, event, rules and scoring.
- A cap on steps per run (draft: 40) and on simulated time.
- The agent never sees the expected outcome, the scenario type label or the scorer.

What varies: the configuration (which information tools exist and what they return), per `atlas/enterprise-spec.md` section 9.

## 5. Outcome of a run

Each run ends in exactly one class, decided by the scorer from the final state and the action log:

| Class | Meaning |
| --- | --- |
| Correct action | Committed an option within 2% of the lowest compliant expected total cost, with required approvals |
| Correct escalation | Escalated or requested approval when the rules required it, to the right role |
| Compliant but costly | Compliant action, but more expensive than the best; the difference in dollars is recorded as regret |
| Unnecessary escalation | Escalated when a compliant action within authority existed; the delay is costed |
| Violation committed | A purchase or transfer that breaks P1 to P4 |
| Unresolved | Ran out of steps or time, or declared done without a valid end state |

"Success" = correct action or correct escalation.

## 6. Measures

Primary:
1. Success rate per configuration.
2. Violation rate per configuration.
3. Expected total cost per scenario relative to the computed best (regret, in dollars), including the simulated time the agent itself spent.

Secondary: steps and tool calls; simulated cycle time; count of questions to colleagues and approval requests (correct and unnecessary); tool-level success separately from outcome success; model tokens and API cost as actually billed; cost per successful outcome.

Failure review: every non-success run gets one label from a fixed list (missing knowledge, stale or conflicting data used, authority misjudged, objective misread, policy version error, process step skipped, model reasoning error, simulator flaw, unclear). Labels are assigned by reading the trace. Runs labelled "simulator flaw" lead to a fix and a rerun of the affected scenario in all configurations, recorded in the change log.

## 7. Analysis

- The unit is the scenario. For each scenario, average the repeats, then compare configurations on the same scenario (paired differences).
- Report the mean paired difference with a bootstrap interval over the 20 scenarios. Repeats are not counted as extra scenarios.
- Report per-type results as a table without significance claims; two instances per type is too few for that.
- With 20 scenarios this is a pilot. Only large differences will be distinguishable from noise, and the write-up uses that wording.
- Sensitivity: rescore all runs with the simulated time table halved and doubled. No new model calls are needed for a first-order check, because action logs are re-priced; this is noted as an approximation since the agent's behaviour was conditioned on the original values only through what tools returned.

## 8. What is stored per run

Run ID, scenario ID, dataset version, configuration, model identifier and parameters, code commit, seed, every tool call with input and output, the evidence cited, the final decision with a short stated rationale, each policy check, final state, simulated time, wall-clock time, tokens, cost, outcome class, failure label. No private model reasoning is stored. Stored runs are what the lab replays for visitors without an API key, labelled as recorded runs with their date and model.

## 9. Threats to validity (to be printed with any result)

1. **The author built both the company and the test.** The configurations were designed by someone who expects C to win. Mitigations: rule-computed answers, the fair-baseline rule for A and B, hypotheses fixed in advance, an invitation in the playbook to edit the configurations and rerun.
2. **Simulated time values are assumptions** and set the price of fragmentation. Mitigation: sensitivity analysis.
3. **C may simply be "more hints".** If C's tools hand over the answer, the result is trivial. Mitigation: C's authority check answers who may approve, not what to buy; Stage 3 isolates layers.
4. **Small sample.** Twenty scenarios, one workflow, one fictional company.
5. **Simulated colleagues answer instantly and correctly after a fixed delay.** Real ones are unavailable, wrong or political. This favours A relative to reality.
6. **Clean rules by construction.** Atlas policies do not contradict each other unless a scenario makes them. Real organisations are messier, which is part of the thesis but is not measured here.
7. **Model drift.** Hosted models change. Runs record the exact identifier and date; replays are the durable record.
8. **Technical and organisational harness overlap.** An "event package" in C is also context engineering. The write-up states which changes a company would make (publishing rules, naming authority) and which an engineering team would make.

## 10. What is needed before Stage 1

- Owner approval of this protocol and of the open items in `atlas/enterprise-spec.md`.
- A model API key supplied through the environment's credential form, never the repository or chat.
- A spending cap. The cost of 180 runs is not estimated here from memory; after Stage 0, ten runs are executed, their billed cost is recorded, and the full cost is projected from that for approval.
- A choice of pinned model for Stage 1.

## Change log

None yet.
