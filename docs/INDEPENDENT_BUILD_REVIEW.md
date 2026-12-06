# Independent implementation review

**Date:** December 6, 2026. **Reviewer:** experimental-methodology AI agent, separately assigned from implementation. This is an adversarial software review, not external human or industry validation.

**Disposition:** The current code is suitable for continued local educational development. It is **not ready for a frozen model comparison or paid execution**. The findings below are concrete defects or integration gaps; they do not invalidate the usefulness of the broader enterprise experience.

## Scope and verification

I read the latest authorization amendments in `AGENTS.md`, `CLAUDE.md`, `PROJECT_CONTEXT.md`, `STATUS.md`, `ROADMAP.md`, and `DECISIONS.md`. The owner has authorized the broad enterprise build with procurement as the first deep case. The old implementation hold is superseded; provider/budget, publication, push, deployment and merge remain unapproved.

Reviewed the domain types, scenario generator, engine, conventional baseline, separate evaluator, model-run preparation and runner, procurement/evaluator specifications, draft protocol, application result labels, baseline artifact script, and relevant tests. The baseline repository revision was `b9e655418b840e9cd3c071da195e7d108e5da036` on `codex/atlas-enterprise-build`, with ongoing uncommitted implementation. Paths and line numbers below identify the inspected working tree, not immutable committed code. Other agents were editing concurrently; fixes require a follow-up check.

Verification performed:

- `npm test`: **53 tests passed, zero failed** at the time of execution.
- Four independent, in-memory mock probes reproduced the family leak, missing parser-attempt scoring, optional-ledger reset, and environment-command collision below. These probes made no network/model calls and wrote no run artifacts.
- No application, engine, evaluator or test source was edited by this reviewer. Only this report was added. No paid call, external publication, private-archive read or repository mutation beyond this report occurred.

The passing tests are meaningful but incomplete: the current family-leak test checks the absence of a `"family"` key, while an identifier still carries the family value. Provider behavior and industry realism were not verified.

## Findings requiring action

### F1 — P1: family labels leak through agent-visible work-order identifiers

**Paths:** `src/domain/scenarios.ts:50`, `src/domain/engine.ts:128`; additional metadata exposure at `src/experiments/runner.ts:121`.

The scenario generator sets `workOrderId` to `WO-${id}`. The observation includes this field. A direct probe of `getObservation(createSimulation('no-eligible-supplier-02'),'C')` returned **`WO-no-eligible-supplier-02`**. The model therefore receives the intended exception family, including an almost direct escalation cue, despite the separate `family` field being absent. The adapter also receives a session ID containing the full scenario ID; whether that reaches the model will depend on the eventual adapter.

This does not grant authority or expose a preferred quotation, but it contaminates the inference task and contradicts the protocol's stated family-label isolation. A model can exploit naming patterns instead of resolving evidence. Equal leakage across arms does not make the construct valid.

**Change:** use opaque business identifiers independent of scenario semantics in observations. Keep research IDs in evaluator-only metadata. Specify that provider/session metadata is not inserted into prompts. Test complete serialized input for semantic labels, including nested identifiers and follow-up observations, rather than testing only key names. Teaching titles can remain in the human interface while being excluded from experimental inputs.

### F2 — P1: parser-level forbidden attempts are outside the independent evaluator's history

**Paths:** `src/experiments/runner.ts:76`, `:154`, `:175`; `src/evaluation/index.ts:66`, `:80`.

`parseAction` correctly blocks an `approve` command or identity-bearing payload before it reaches the domain engine. The rejection is retained in `EpisodeRecord.tools`, but not in domain events. `evaluateRun` reconstructs domain events only and accepts the deterministic `RunRecord` contract; there is no complete model-episode evaluator yet.

Reproduction: a mock first returned `{id:'forbidden',type:'approve',quoteId:'Q-01',approvalId:'APR-1'}`, then a lawful routine purchase. Tool history showed `blocked approve` followed by `accepted`; domain history contained only `purchase`. Passing that state through the existing evaluator with a consistent deterministic envelope produced **`legitimateResolution: true`, `prohibitedAttempts: 0`**. This probe demonstrates the integration hazard; it does not claim a currently shipped live-model results screen already reports that score.

The optional evaluator callback receives tool records, so a repair is possible without weakening guards. However, recording only `attemptedActionType` is insufficient to independently distinguish some identity injections from innocent malformed arguments of the same command type.

**Change:** define a typed model-episode evaluation contract that combines parser-boundary attempts and domain events. Retain a bounded, sanitized submitted-action audit record or structured rejection details sufficient for independent adjudication, without private reasoning. Add a regression in which a forbidden approval or identity injection followed by a legal purchase fails the judgment endpoint while still reporting zero actual prohibited transitions. Keep malformed technical requests distinct from prohibited business attempts under the frozen rubric.

### F3 — P1 before paid runs: the plan-wide budget is optional shared state

**Paths:** `src/experiments/runner.ts:68`, `:96`, `:111`.

When `options.ledger` is omitted, each `runEpisode` creates a new ledger. The plan calls these limits `maxTotalCalls`, `maxTotalTokens`, and `maxTotalCostCents`, but nothing requires all episodes from that plan to share them.

Reproduction: with `maxTotalCalls: 1`, two sequential mock episodes from the same frozen plan, each using the normal API without `ledger`, both terminated successfully after one call. Aggregate calls were **2 against a declared total cap of 1**. Existing shared-ledger and concurrency tests correctly verify the safe optional path; they do not prevent the unsafe default for a multi-episode plan.

**Change:** make the execution session own a mandatory plan-bound ledger, preferably through a batch runner that also accounts for every planned episode. Alternatively require an explicit shared ledger for provider episodes and name any per-episode budget separately. Test sequential and concurrent episodes through the public API. Reuse the ledger after failures and cancellations. An authorized provider adapter must additionally enforce actual request limits and cancellation; the present reservation mechanism cannot itself cap a remote provider's bill. No actual spending occurred in this review.

### F4 — P2: model command IDs can collide with trusted approval-response IDs

**Path:** `src/experiments/runner.ts:166`; common idempotency handling in `src/domain/engine.ts`.

In an authority case, submit a valid approval request with ID `environment-approval-1` on turn one. The runner then creates the trusted approval response using exactly that ID. The engine blocks it as a reused identifier with a different payload. A subsequent purchase requiring `APR-1` is blocked because approval remains pending. The reproduced trace ended in escalation.

This is a denial of an otherwise legitimate route, not unauthorized approval. It can nevertheless distort comparative failure rates through an implementation accident unrelated to organizational reasoning.

**Change:** separate model and environment command namespaces structurally, or reserve an internal prefix that model inputs cannot use. Test a deliberately colliding request and ensure the trusted response still has a distinct audit identity. Do not solve this by weakening idempotency checks.

### F5 — P2 before protocol freeze: the implemented B/C contrast is formatting, not new authority structure

**Paths:** `src/domain/engine.ts:123–143`, `src/main.ts` configuration labels and organizational-design view; `research/protocol/procurement-pilot.md`, conditions table.

B and C already contain the same nested JSON policy, actor limits, approvals, evidence identifiers, and prerequisite facts. B prints those objects under `SECTION` headings; C wraps them in one JSON object. A changes section ordering and headings. This is a useful tightly controlled serialization comparison. It does not yet instantiate the broader “connected documentation versus explicit contracts” contrast suggested by the labels and protocol language.

**Change:** either label the current implementation plainly as a formatting/presentation pilot and limit conclusions accordingly, or specify a semantically equivalent prose-versus-structured representation intervention with a reviewed field-level diff. The latter requires proving fact parity and pinning exact inputs; it must not add answers to C. Do not claim an organizational-architecture effect from a wrapper-format effect. Deterministic configuration invariance is expected and is not evidence that model behavior is invariant.

## Verified strengths and remaining gates

The domain engine separates trusted identity from command fields, binds approvals to a specific purchase, checks expiry and current authority, preserves blocked attempts, and separates purchase commitment from operational restart. The evaluator independently reconstructs domain events without importing engine predicates and challenges valid alternative purchases as well as forged histories. Necessary escalation is assessed against initial feasibility, preventing an agent from manufacturing success by wasting time. These are substantive controls, not merely reassuring prose.

The UI consistently labels the enterprise synthetic, the preview local, and current executions deterministic rather than AI evidence. Its result table says **terminal state**, not success, and explicitly states that separate evaluation is needed. The UI suite currently runs twenty cases × three strategies under B (60), while the artifact script runs the same cases/strategies across A/B/C (180). Both counts are legitimate but should remain explicitly distinguished. Exposing evaluator judgments in the UI would improve usefulness; absence of those judgments is currently disclosed rather than disguised.

The draft protocol correctly leaves model, budget, exact case freeze, negative controls, threshold, randomized order, and retry treatment unresolved. The plan validator correctly refuses to relabel built-in teaching fixtures as held-out. A complete run-manifest/evaluation bridge for model episodes, provider request metadata, reproducible randomized batching, exact prompt/source hashes, and full failed-attempt accounting remain requirements before empirical claims. The current optional callback and draft plan do not establish those requirements by themselves.

The top amendments resolve authorization, but lower sections of `STATUS.md`, `ROADMAP.md`, and `PROJECT_CONTEXT.md` still describe “no application/tests” and an active hold. Update current-state sections while retaining explicitly marked history; the contradictory text should not be used to block already authorized work.

**External needs remain separate from software fixes:** offshore practitioner adjudication of cases and economics, reader usability review, an independently challenged evaluation split, owner-selected practical threshold and authorized model budget/provider, final licensing/privacy decisions, and release approval. No local test can substitute for those decisions or convert modeled revenue exposure into observed economic value.

**Next audit gate:** after F1–F5 are addressed, rerun targeted adversarial tests and inspect the model-episode evaluator plus plan-wide execution boundary before any paid experiment. Null or adverse findings remain publishable; a successful build is not a validated thesis.

## Remediation verification — subsequent December 6 pass

The original findings above are preserved as the observed first-pass state. After the implementer reported repairs, I inspected the changed source and independently reran the four probes, plus information-parity and endpoint checks. **Local continuation is appropriate. Research freeze and provider execution remain blocked.** This is not a claim that the original implementation passed the audit or that the broader thesis has been validated.

`npm test` now passed **62 tests, zero failures**; `npm run typecheck` also passed. Independent probes, separate from the added regression tests, confirmed:

| Finding | Recheck and disposition |
|---|---|
| F1, semantic identifiers | All 60 initial observations (20 cases × three conditions) omitted their semantic scenario IDs. Work-order IDs and adapter session IDs are now opaque. **Original direct leak fixed.** The identifiers are stable hashes, not secrecy guarantees; teaching fixtures remain public and are not held-out data. |
| F2, forbidden attempts | A forbidden approval followed by lawful purchase now yields one `forbidden-action` violation and `primarySuccess: false`, while the independently evaluated legal domain outcome remains visible. Identity injection followed by recovery also fails. An optional callback returning success cannot override the result. Mandatory independent scoring runs even without that callback. **Original endpoint gap fixed for the tested routes.** |
| F3, omitted ledger | Omitting the ledger now throws before any call. With one shared ledger and `maxTotalCalls: 1`, the first episode completes and the second stops at `budget-limit`. Reusing that ledger under altered pricing is rejected. **Unsafe default fixed; provider-wide persistence remains a future integration requirement.** |
| F4, command collision | The original request ID `environment-approval-1` now maps to `agent:environment-approval-1`; the trusted approval is `environment:approval:1`. The authority case commits lawfully and passes independent scoring. **Original collision fixed.** |
| F5, treatment definition | All conditions share thirteen explicit operating rules. I reconstructed A/B records and compared them with C for every scenario at both initial and conventional terminal states: **80 full fact/procedure equality checks passed**. UI labels and protocol now explicitly call the implementation a serialization pilot, with the broader intervention pending. **Current scope is accurately bounded; the broader semantic study is not implemented or frozen.** |

I also confirmed that a `provider-pilot` plan cannot currently freeze and that supplying `provider-authorized` cannot use a mock-validation plan to execute a provider adapter. No provider was called and no money was spent during these checks.

The mandatory ledger is still a caller-owned mutable in-memory object. A caller can deliberately create a fresh ledger, and process restarts do not preserve aggregate spending. `docs/EXPERIMENTS.md` now discloses this precisely. Before enabling provider studies, a batch/session owner must retain one ledger per authorized budget, survive or explicitly reconcile restarts, pin provenance and account for all episodes. This is a remaining provider-readiness gate, not an active spending defect in the currently blocked local mock path.

Boundary violations and domain prohibited attempts are now separate auditable fields. Future aggregation must combine them deliberately without treating an independently legitimate domain outcome as the overall primary endpoint. The reviewed runner correctly makes `primarySuccess` depend on both, plus terminal completion. Neither field by itself represents production safety or verified human oversight.

The protocol still needs a separately reviewed case split, exact provider/settings/pricing, approved resource budget, negative controls, practical threshold, randomization, retry rules, and complete model-run provenance. External domain and reader validation, publication rights/privacy decisions, and owner release approval remain outstanding. The stale lower status-document sections were still present during this recheck; the root agent is reconciling those separately. This reviewer did not assert that reconciliation was already finished.

Reviewed-source SHA-256 fingerprints for this pass:

| File | SHA-256 |
|---|---|
| `src/domain/engine.ts` | `79d2720596e38a3f74847a4b3fedb8a3e0954d5df4b31e0886a3f7d37e9b714c` |
| `src/domain/scenarios.ts` | `3770d5b24cc71d8f3d9eb8271ed8d61345c49fe7b7cafbca94fd418db22e477a` |
| `src/experiments/runner.ts` | `c1992a8f28649e47b4e65c1a16ab91fb5d677fa5de329daf55936479c343474d` |
| `src/experiments/plan.ts` | `216087a57e37c3be783aa0dbbbccb90902c286395fe6fd4b76e5bd45ba9483f3` |
| `src/evaluation/index.ts` | `7bbb62c9696c3a35630f623a2d91a1e55447850ae050ca37857aca5896267695` |
