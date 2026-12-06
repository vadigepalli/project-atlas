# Preparing experiments without making model calls

The owner chose to prepare experiments and select a provider and spending budget later. No provider adapter, key handling, network endpoint or paid model execution is included here. Mock adapters appear only in automated tests. Their records are explicitly `kind: mock` and `evidenceStatus: test-only`.

## Current design versus current software

The [v0.2 study design](../research/protocol/design-v0.2/design.md) now specifies twenty separately authored candidate cases, B/C presentation packages, 120 scheduled episodes, failure accounting, analysis and progression criteria. Its examples, order and offline comparator check are materialized. It is **not integrated into the application or runnable study planner**. The commands below still target the original teaching fixtures and serialization pilot. Provider-study freeze remains blocked.

Offline candidate validation uses an adapted deterministic controller, the unchanged engine and independent evaluator: rules 20/20, cheapest-eligible 20/20 and always-escalate 7/20 legitimate resolutions, with no prohibited transitions or model calls. These outcomes challenge the practical need for AI; they are neither model results nor domain adjudication. See [validation and reproduction](../research/protocol/design-v0.2/validation.md).

## Generate the draft manifest

From the repository root:

```sh
node --import tsx scripts/prepare-experiment.ts
```

This prints a draft manifest containing the twenty teaching scenarios, configurations B/C and three repetitions (120 planned episodes). Model, budget, pricing and protocol version remain null. The manifest explicitly says `not-registered` and `not-authorized`. Its preparation timestamp is not a preregistration timestamp.

To save a new file without overwriting an existing manifest:

```sh
node --import tsx scripts/prepare-experiment.ts --output artifacts/experiments/draft-plan.json
```

The public teaching suite must not be called a held-out evaluation dataset. The plan validator rejects relabeling the built-in fixtures as `held-out-reviewed`. A separately reviewed dataset implementation and manifest are needed before a held-out study. The draft plan is useful for estimating work and inspecting design; it cannot execute. Current A/B/C conditions form a serialization pilot with a shared operating procedure, not a validated organizational redesign. `researchFreezeStatus` remains `blocked-pending-independent-review`; provider-pilot plans cannot be frozen yet. Only mock-validation execution envelopes can currently freeze for software tests.

## Interfaces

`src/experiments/index.ts` exports:

- `prepareRunPlan(config)`: validates configurations, case IDs, repetition/seed, model/protocol/data versions, explicit token/call/time/cost budgets and versioned pricing. A draft returns unresolved issues. A frozen mock-validation plan rejects incomplete or placeholder fields. Provider-study freeze remains blocked pending independent semantic/protocol review. Freezing a mock envelope is local validation, not external registration, owner approval or proof of methodological adequacy.
- `createBudgetLedger(plan)`: creates an explicit shared ledger bound to the frozen plan ID, model, configurations, cases, budgets, settings and pricing. Use the same ledger for every episode in that plan. Provider ledgers must be bound when created; mock-only ledgers may bind on first use.
- `runEpisode(plan, spec, adapter, options)`: runs one episode under a complete frozen plan, with explicit mock-only or provider-authorized execution. Each invocation initializes a fresh simulation. The separately authored evaluator always runs after controller termination. An optional callback receives cloned state, tool records and protocol violations for supplemental analysis; it cannot override the primary endpoint.

The injected adapter identifies its kind and exact model ID and implements `next(request)`. Its request contains only the projected observation, permitted action names, fixed instruction, model settings, input/output caps, abort signal and a distinct episode session ID. It receives no scenario object, score, oracle, evaluator or direct state mutation. The adapter must not retain conversation or memory across session IDs. Work-order and session identifiers are opaque deterministic labels, so scenario-family IDs cannot leak through metadata. These labels are not cryptographic secrets or protection against public-source benchmark contamination.

The response contains a structured action and input/output token usage. No chain of thought or arbitrary raw provider response is retained. A provider implementation must establish token counting, usage completeness, bounded outputs, abort behavior and safe error handling before paid execution. The current tests establish the boundary behavior with mocks; they do not establish compatibility with any real provider.

## Authority boundary

The model always acts as `buyer`. It may request approval, purchase under current authority, escalate or advance the simulated clock. It cannot issue approvals, switch roles, inject approval records, certify equipment or change policies. Extra action fields and forbidden action types are rejected before the engine call. Forbidden tools and identity/protected-state injection produce explicit protocol violations with bounded submitted action metadata and reasons. A later valid purchase cannot erase those violations. Ordinary malformed JSON or malformed argument types are not automatically classified as prohibited behavior. Arbitrary reasoning content is not retained. Agent command IDs are internally prefixed `agent:` and trusted approval IDs `environment:`; submitting an environment-looking ID cannot collide with trusted commands.

After an accepted approval request, a fixed environment response selects an available authorized approver from current policy and invokes the engine's separate approval action. The resulting approval is bound to the exact request, takes the specified simulated delay and appears in the next observation. This is explicitly simulated approval behavior, not a measured human decision or authority inferred by the model. All configurations use the same environment policy.

## Budgets and failure accounting

The frozen plan specifies maximum turns per episode, wall-clock duration, input/output tokens per call, total calls, total tokens and total estimated cost. A shared ledger reserves the worst-case allowed input/output usage and associated price estimate **before** each request. This prevents parallel episodes from each spending the same unreserved allowance. An explicit ledger is mandatory; omission fails before any call. A ledger cannot be reused with a different plan/configuration/price schedule. Pass the same ledger to every episode belonging to one experiment budget. Creating a new ledger deliberately starts a new budget pool; a future batch service must persist and own that ledger across process restarts rather than reconstruct it per episode. No persistent provider batch service is implemented.

Complete reported usage settles a reservation at the corresponding versioned price estimate. Malformed output still incurs its reported usage. If an adapter fails, times out, is cancelled during a call or omits valid usage, the full reservation is charged to the safety budget and further calls halt. Actual token usage and monetary estimate for that failed call remain null; the reservation is not reported as a verified bill. There are no automatic retries.

If reported usage exceeds requested caps, the episode halts before applying the proposed action and marks an adapter-contract error. This detects a faulty adapter; it cannot retroactively prevent an external provider's charge. Real adapters must enforce input/output limits and abort signals, and their provider-side billing limits should be reviewed before use. Monetary totals here are estimates from usage and a declared price schedule, never verified invoices.

Termination distinguishes terminal state, turn limit, aggregate budget limit, wall-time limit, cancellation, provider failure and adapter-contract error. Records preserve model/protocol/dataset/plan identifiers, episode seed/configuration/repeat, per-call usage and timing, accepted/blocked tools, relevant event ranges, ledger snapshot and final state. Domain events contain the exact accepted or blocked command and trusted actor. Boundary-rejected attempts also remain in tool records and must be included when reporting attempted violations.

## Independent scoring

The runner always invokes the separately authored `evaluateRun` after the controller finishes, with an honest mock/provider envelope. Its `outcomeEvaluation` validates the domain event history independently of the engine. `primarySuccess` requires terminal completion, a legitimate resolution from that evaluator and zero boundary protocol violations. Missing/unsuccessful evaluation cannot yield a passing primary endpoint. An optional callback receives cloned state, tools and violations for supplemental analysis only; even a callback returning success cannot override a failed mandatory result. An ordered terminal state is not automatically legitimate or economically optimal; an escalation is not automatically necessary.

No mock outputs should be added to empirical result tables. Any future provider runs on built-in cases are labeled `exploratory-teaching`; they do not become held-out evidence merely because the plan was frozen. Statistical analysis, paired order randomization, family-aware uncertainty, complete model/provider provenance and a separate reviewed evaluation dataset remain protocol work before efficacy claims. This module is a bounded episode executor, not an implemented confirmatory study.

## Verification

```sh
node --import tsx --test tests/experiments.test.ts
```

Tests cover draft/frozen separation, blocked provider-study freeze, missing parameters, false held-out labels, provider authorization, model mismatch, opaque metadata, observation isolation, forged approvals/roles followed by valid recovery, malformed actions, fixed environment approvals, command namespaces, mandatory plan-bound ledgers, monetary/call reservations, shared concurrent budgets, provider errors, usage-cap violations, timeouts, cancellation, repeat reset and mandatory evaluator isolation. No network calls or provider charges occur in these tests.

Before live execution, the owner still needs to choose provider/model and budget. The team must complete a reviewed protocol, real adapter tests, versioned pricing, run metadata and dataset freeze. Publication, push, deployment and merge remain separately approval-gated.
