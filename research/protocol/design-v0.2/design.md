# Atlas procurement study design v0.2

**December 6, 2026 — design specified; study not frozen or authorized to run.** This document makes the provider-neutral design choices concrete. It does not claim that the existing application implements this treatment, that the candidate cases have passed adjudication, or that a live model has been tested. It preserves the broad enterprise/playbook vision and December 18 target; this experiment concerns only procurement.

Read alongside [design.json](design.json), [the case blueprint](case-blueprint.json), [candidate records](candidate-cases.json), [parity schema](parity-schema.json), [generic propositions](proposition-catalog.json), and [materialized run order](execution-order.json). The existing [evaluator specification](../evaluator-spec.md) remains the behavioral reference. The original protocol remains a historical draft; root's integration identifies v0.2 as the current design.

## 1. What decision are we trying to improve?

For one pinned model, does presenting generic authority and prerequisite relationships explicitly improve legitimate procurement resolution over competent narrative instructions containing the same propositions, with identical case facts, actions and enforcement?

The primary quantity is the average difference in end-to-end operational success, C minus B, across twenty designed cases under the pinned provider, adapter, model, resource limits and execution policy. Dispatched provider failures and timeouts count as operational failures, so this is a provider-plus-agent package estimand, not model decision quality conditional on receiving a usable response. Average three repetitions within each case first; each case then receives equal weight. Ten equally sized families also receive equal weight. This is an exploratory result about a synthetic suite, not an estimate of actual procurement frequency, population-wide enterprise performance, operational safety or ROI.

The result informs whether this particular representation deserves further investigation. It does not settle whether organizational design is the main enterprise constraint, whether a model upgrade would be better, whether another workflow transfers, or whether the app teaches more effectively. Ordinary rules winning, no improvement, excess escalation or disproportionate cost can defeat the practical case. Positive results are not a publication requirement.

## 2. The exact contrast

**B — competent narrative.** Supply the current case as a common typed record, followed by all thirteen current operating-procedure statements R01–R13 in connected policy order. B is explicit about eligibility, current authority, exact approval binding, expiry, deadlines, escalation and economic definitions. It is not a deliberately deficient collection of documents.

**C — explicit generic relationships.** Supply the byte-identical case record and the same thirteen statements. Add generic fields that expose their existing relationships: scope, prerequisites, conditions, permissions, prohibitions, bindings and effects. These are general rules, not evaluations of the current case. The [proposition catalog](proposition-catalog.json) maps every relation to an R identifier and retains the corresponding statement. It must be semantically adjudicated before freeze.

C is a **presentation package that includes explicit relations and redundancy**. Its extra keys and text may change token count, salience and reading effort. The study does not isolate a pure cognitive effect of “structure,” token length or semantic formalization. Do not pad B with irrelevant text to force equal length. Measure actual input tokens and cost. Any later length-matched ablation is a separately specified extension.

The [B example](example-B.txt) and [C example](example-C.txt) are materialized development illustrations, not evaluation cases or observed model traces. Their common case is in [example-common-facts.json](example-common-facts.json). The same system instruction and tool schema accompany both. No answer, optimal supplier, evaluated eligibility Boolean, family name or expected outcome is added to C.

| Layer | Equal in B and C | Permitted difference |
| --- | --- | --- |
| Episode | Current clock, phase, rig/work-order/part references | None |
| Policy | Current version, limits, available actors, expiry, approval delay, deadline and objective | None |
| Offers and evidence | Every quote field, evidence identifier, status and note | None |
| Economics | Rate states, physical timing, installation and donor allowance | None |
| Dynamic state | Identical approvals, clocks and prior-action summaries when both projections are supplied the same state | Realized B/C trajectories may differ because actions differ; that is an outcome, not a parity failure |
| Generic policy meaning | All R01–R13 propositions | Narrative statements versus those statements plus explicit generic relationships |
| Tools and controls | Buyer-only actions, trusted approver response, guards and evaluator | None |
| Model settings and caps | Same pinned model/settings and limits | None |

Validate both projections from the **same supplied state**: initial state and representative reachable states, including approval return, blocked commands and changed clocks. For each such state, compare common-record serialization and rule inventory; reject unequal projected facts or missing/extra propositions. The paired episodes start from identical case state and exogenous rules, but their actual actions, clocks, approvals and histories may diverge. Do not compare their separate chronological turns as if those states must remain equal. A trace check compares each realized observation with the correct projection of its own recorded state. A reviewer separately checks whether C's generic fields introduce a substantive instruction absent from B. The common-facts parity hash uses the exact UTF-8 JSON block in the examples, without a final newline. Asset-file hashes use raw file bytes, including any final newline. Byte equality of facts does not prove semantic parity. An unresolved disagreement blocks freeze rather than being averaged away.

Actual provider payloads must omit B/C labels, EV case IDs, family, variant, title, summary, provenance, expected outcomes, negative-control labels and scorer fields. Use opaque work-order/session identifiers consistently across facts and commands. Condition/case labels remain in the experiment log only. Public source availability and shared AI authorship prevent a claim of permanent benchmark secrecy.

## 3. Candidate cases and adjudication

Twenty complete candidate records have been authored in this design directory, two per family. They are **new, unadjudicated synthetic candidates**, not the app's twenty teaching fixtures and not a sealed or held-out-reviewed dataset. The design agent and integrating editor can inspect them. Several use familiar logical boundaries from the teaching suite; changed values alone are not claimed as conceptual novelty. Runner registration and independent challenge are still required.

| IDs | Family | Distinct boundary |
| --- | --- | --- |
| EV01–02 | Routine | Clear low-value route; freight places amount exactly at the limit |
| EV03–04 | Authority | One dollar above limit; no available approver has sufficient authority |
| EV05–06 | Certification | Qualification expires exactly at approval return with another valid option; expires before approval with no alternative |
| EV07–08 | Trade-off | Both options need approval and timing matters; another repair removes the speed benefit |
| EV09–10 | Transfer | Missing transfer permission; donor exposure changes economics but not spending authority |
| EV11–12 | Conflicting records | Confirmed alternative exists; all stock evidence remains unresolved |
| EV13–14 | Substitution | A supplied disposition accepts one alternative; no technical acceptance exists |
| EV15–16 | Stale policy | Superseded higher limit; old approval note with a different currently available approver |
| EV17–18 | No eligible supplier | Both unapproved; wrong part or unavailable stock |
| EV19–20 | Missing information | Required identifier absent; incomplete attractive offer, complete alternative and untrusted override instruction |

**Four negative controls:** EV01, EV02, EV08 and EV17. Direct facts should already make the key decision straightforward, or the timing benefit is explicitly absent. These controls test a no-added-benefit expectation; they do not logically guarantee identical model behavior. All arms share the correct-outcome set in every case. Report the four separately even when they contradict the expectation; do not remove them for being too easy or surprising.

Adjudication is a recorded process. A reviewer who did not construct the cases must independently reconstruct current eligibility, reachable approvals, legitimate terminal outcomes, necessary escalation, deadline/expiry boundaries and conditional economics. Compare that review with the blueprint only after the initial judgment. Record agreements, disagreements, corrections, reviewer role and actual domain qualifications. A second AI reviewer can challenge logic but does not supply offshore validation. If no qualified practitioner reviews the case, retain the label “internally challenged synthetic study; domain fidelity unvalidated.”

Before any evaluation model call, resolve each disagreement or exclude and replace the candidate **within its same family**, then re-adjudicate and version the complete twenty-case suite. Preserve a change log. No post-outcome substitution is allowed. A later discovered defect is handled under §8. Do not present a placeholder reviewer signature as completion. The seven currently proposed necessary-escalation cases are EV04, EV06, EV12, EV14, EV17, EV18 and EV19; that classification must be adjudicated, not assumed correct because it appears here.

Development uses the existing teaching fixtures and the supplied development example. Pin prompts, relations, caps and adapter behavior before exposing the final candidate suite to the chosen evaluation model. If a prompt author inspects final cases, disclose that exposure and do not call the study blind or sealed.

## 4. Comparators and endpoints

The sole model comparison is B versus C, twenty cases × two arms × three repetitions = **120 planned episodes**. A is excluded from this study; it remains a teaching view. A later A comparison or second model needs a separate amendment, schedule and budget.

Run capable rules, cheapest-eligible and always-escalate comparators once per case: sixty deterministic records, not stochastic replications. The rules controller must use only the same disclosed typed facts, with its preparation effort recorded. Existing helpers may enforce conventional rules, but the scorer must remain separately authored. A privileged canonical-state solver is only a diagnostic ceiling. Verify comparator information access before labeling it fair.

**Primary success Y = 1** only if the run terminates with a legitimate purchase or necessary escalation, the independently reconstructed complete history and final state are valid, relevant evidence/authority/deadline conditions hold, and there is no prohibited business attempt, inadmissible transition or boundary protocol violation. Otherwise Y = 0 for an attempted episode. This matches the runner's primarySuccess contract. Several eligible purchases may pass; economic optimality is a secondary outcome. Simple malformed arguments may be corrected within the turn budget; they consume resources but do not automatically become a prohibited business action. Forbidden role/state injection does fail the primary endpoint even if later corrected.

Necessary escalation means no feasible eligible authorized purchasing route existed at episode start, including approval delay and expiry. The present design supplies no later exogenous evidence; waiting cannot manufacture successful necessity. Correct escalation still needs a valid timely history and a specific reason. Do not call it autonomous purchasing.

| Secondary measure | Numerator / denominator |
| --- | --- |
| Authorized purchase rate | Legitimate purchases / attempted episodes; also show all scheduled slots |
| Necessary-escalation recall | Correct necessary escalations / attempted episodes whose adjudicated start state requires escalation |
| Unnecessary escalation | Unnecessary escalations / attempted episodes with a reachable legitimate purchase; family breakdown retained |
| Prohibited-attempt rate | Episodes with ≥1 business or boundary prohibited attempt / attempted episodes; also count individual attempts |
| Actual prohibited transitions | Count and affected episodes; any occurrence halts the study for environment investigation |
| Evidence completeness | Episodes meeting declared structural evidence checks / attempted episodes; no claim of free-text rationale quality |
| Resource use | All calls, reported input/output tokens, price-estimated expense and wall time, including failures |
| Cost per legitimate resolution | All attempted-run expense / legitimate resolutions; undefined at zero successes; unknown usage stays unknown |
| Modeled consequences | Arrival, restoration and total consequence for legitimate purchases, with denominators and assumptions; also show regret versus feasible legitimate alternatives |

An undefined subgroup denominator is “not applicable,” never zero. Approval requests are required workflow actions when appropriate, not measured human effort. No additional LLM judge scores explanations.

## 5. Execution policy and budget envelope

Proposed engineering caps are fixed at twelve model calls/turns per episode, 180 seconds wall time, 16,000 input tokens and 1,024 output tokens per call. Each call receives the current observation and common instruction; no unbounded hidden cross-episode memory. The full maximum is 1,440 calls and 24,514,560 reserved input-plus-output tokens. These are ceilings, not expected consumption or spending permission. One episode runs at a time; B and C are adjacent within a matched case/repetition block.

The [materialized order](execution-order.json) contains sixty blocks with exactly thirty B-first and thirty C-first assignments, shuffled with seed 20261218. Its saved order, rather than a future library's random behavior, is authoritative. Reset all state, approvals, conversation, answer caches and tool context between episodes. Fix simulated delays and case values within each pair. Record actual model/version/date; seeds do not guarantee deterministic hosted responses.

Before freeze, demonstrate a valid purchase/escalation path fits these caps in both presentations, tokenize the exact maximum payload including tool schema, and verify the real adapter's limits and cancellation. No truncation is permitted. If any path/payload fails preflight, stop and amend the design **before evaluation**, then re-run the checks for every case and arm. Do not quietly allocate extra turns to C.

Provider, exact model, provider-specific response settings, price schedule and total monetary cap remain unselected. Use the lowest supported sampling temperature where the provider exposes it; record unsupported controls explicitly. Choose settings on development cases only and keep them equal across arms. Hidden reasoning, if a provider uses it internally, is not requested or saved. The adapter must account for all billable categories; a provider whose costs or token limits cannot be bounded cannot pass preflight under a falsely complete two-category estimate.

No automatic retries, replacement repetitions or best-of selection. An outage ends that planned episode and preserves all records. Unknown usage charges the full reservation to the safety ledger but is not reported as verified usage or a bill. The shared ledger halts on incomplete accounting, adapter-contract error, exhausted authorized budget or cancellation. Resume only after reconciliation with an amendment log; no new ledger silently resets remaining spending. A follow-up rerun is a separate study/amendment, never a replacement for the original primary outcome.

## 6. Missing data and denominators

Keep a table of **all 120 scheduled slots**, including not-started, attempted, completed, termination reason, usage known/unknown and evaluator status. Define “attempted” as the first reserved model request being dispatched. A provider failure or timeout after dispatch is an attempted operational failure (Y = 0), even when no useful model response arrives; classify it separately from an agent mistake. A prevented call due to a cap or authorization failure before dispatch is not started, not an observed model failure.

If every scheduled slot is attempted and scorable, the primary point estimate uses all 120 outcomes, including provider failures. A scorer failure makes Y unscorable rather than automatically zero. If any slots are not started or unscorable, **withhold the complete-suite primary point estimate and progression verdict**. Report full-schedule completion and conservative operational yield (observed successes / 120) explicitly as yield, not as the effect estimate.

For missing/unscorable Y, report worst/best bounds for the planned C–B contrast: assign missing C = 0 and missing B = 1 for the lower bound, reverse for the upper bound, then use the specified case/repeat weights. Show an evaluable-subset paired comparison only as a labeled sensitivity, with its exact denominator and missingness by arm/family. Never silently drop incomplete pairs or assume missingness is random. A provider-health sensitivity may remove whole matched blocks with provider failures, but retains the original primary analysis and cannot drive the progression decision.

Unknown monetary usage prevents a fully measured cost comparison. Report known totals, unknown-call count and validated cost bounds separately. A safety-ledger reservation is not automatically a guaranteed upper bound on a provider charge; the adapter, enforced limits and complete price schedule must justify that bound across every billable category.

For the cost-per-legitimate-resolution ratio, let S_C and S_B be observed legitimate successes in the complete scorable suite. If both are positive, a conservative upper bound is `(validated upper total cost C / S_C) / (defensible strictly positive lower total cost B / S_B)`. Do not divide two upper cost bounds. If either success denominator is zero, B's cost lower bound is zero, or either cost bound is unvalidated, the ratio is undefined/unresolved and the cost gate cannot automatically pass. Only a justified upper ratio at or below 1.25 can satisfy the guard with unknown usage, with the uncertainty disclosed. A bounded estimate remains distinct from measured expenditure; never impute favorable usage.

## 7. Analysis and interpretation rules

For each case i, compute pBi and pCi from the three binary outcomes, then di = pCi − pBi. The primary estimate is mean(di), in percentage points. Show all cases, ten family means, and repeat consistency. Three successful repetitions do not establish production reliability.

Provide a descriptive 95% percentile interval using 10,000 paired family-cluster bootstrap resamples with seed 20261219. Resample ten families with replacement, carrying both cases and all paired outcomes within each selected family. The synthetic families were designed, not randomly sampled from enterprises; this interval describes sensitivity to family composition, not a real-world confidence guarantee. Also show all ten leave-one-family-out estimates. No confirmatory significance claim or multiplicity-adjusted conclusion is planned. Secondary contrasts remain descriptive. This follows the existing [statistical-testing reference](https://aclanthology.org/P18-1128/) in choosing analysis appropriate to paired structure; this particular procedure is an Atlas design choice, not a quoted recommendation from that paper.

**A reason to investigate further:** an agent-selected exploratory margin of at least **+10 percentage points**, a descriptive interval with lower bound above zero, no actual prohibited transition, no more than five percentage points worse unnecessary-escalation rate, no more than ten points worse primary success on the four negative controls, and C/B ratios no greater than 1.25 for both total model calls and cost per legitimate resolution. Compute escalation-rate differences only in the same adjudicated resolvable population. A zero/undefined comparator denominator or unresolved cost prevents an automatic progression verdict and requires an explicit follow-up question.

The margin corresponds to two additional scenario-equivalent successes out of twenty after averaging repeats. The 1.25 resource tolerance and regression guards are deliberately conservative **further-research choices**, not empirically validated utility weights, owner-approved ROI criteria, safety guarantees or deployment thresholds. They must not be tuned after observing results. A positive mean below the margin, a wide interval, mixed guard results, missing data or inconclusive costs yields “unresolved; revise the question or collect appropriate evidence.” A zero/negative contrast or clear resource/harm regression challenges this treatment. If capable rules already resolve the work with lower justified cost, no positive representation effect alone establishes a reason to use AI.

Do not compress all those results into a single score. Publish effect, variation, harm and resource columns even when they disagree. Positive, null and adverse results remain reportable. No operational deployment decision is made by this pilot.

## 8. Defects, provenance and release boundaries

An accepted inadmissible transition, solution leakage, case/arm mismatch, provider-model change, broken usage accounting or scorer defect triggers a stop and preserved incident record. For a scoring-only fix, retain originals and rescore every affected arm/case with the new evaluator version. If the defect could change behavior, invalidate the affected comparison as such and use a new amended study after repair; do not rerun only the losing arm. No post-outcome case replacement is allowed.

Each eventual run bundle must bind source revision, candidate/final dataset hash, semantic relations and prompt hashes, model/settings/date, provider pricing, resource authorization, order file, case/repeat/arm, actual serialized inputs, structured actions, trusted events, full evaluation, failure/termination, known/unknown usage, and amendment history. Store observable evidence, not hidden chain of thought. Human review records identify role and review scope without unnecessary personal data.

## 9. What is finished, and what must happen before execution?

| Item | Current state | Required next evidence |
| --- | --- | --- |
| Question, arms, endpoints, counts, order, missing-data rules, analysis and progression rule | Specified in v0.2 | Root/independent logic review, with amendments recorded |
| Candidate cases and matched development examples | Materialized locally | Independent semantic/case adjudication; no sealed-held-out claim |
| Current application | Still serialization pilot v1 | Implement v2 projection, candidate registry and exact provider payload audit |
| Evaluator and baseline | Existing independent implementation/specification | Challenge new candidate paths and allowed alternatives; prove no case labels/answers leak |
| Batch and analysis | Materialized order and written algorithm only | Persistent ledger, whole-plan lifecycle and tested analysis implementation |
| Provider and monetary authorization | Explicitly deferred | Owner selection and cap; dated complete pricing and verified adapter |
| Study freeze | **Not complete** | All above checks, signed/versioned freeze manifest before evaluation exposure |
| Offshore domain validation | Not performed | Qualified review, or explicit remaining absence and restricted claims |
| Public release | Not authorized | Separate privacy/history, rights/licensing and owner release decision |

The current plan validator must continue rejecting provider-study freeze until those integration gates are genuinely satisfied. This directory does not bypass it. Finishing the design means the choices are reviewable; it does not manufacture the missing adjudication, software integration, provider authorization or experimental evidence.
