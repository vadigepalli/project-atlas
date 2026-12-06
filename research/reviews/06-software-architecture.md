# Independent review 06 — Software architecture

**Date:** 2026-12-06. **Recommendation: CONDITIONAL GO for a narrow research preview; NO-GO for promising the full proposed platform by December 18.** This is an independent AI-agent review, not independent human expert validation. No other reviewer reports or synthesis were consulted. No application was built or tested.

## Scope and evidence

I read the complete December 4 handoff `PROJECT_CONTEXT.md` and its `CLAUDE.md`, and the repository's README, CLAUDE, ROADMAP, DECISIONS and approved company profile. The inspected baseline is `9465d8ddc0b96cfb71da238522b0bb2397d1c34d`; the review branch is `codex/thesis-validation-2026-12-06`. Its seven tracked files contain documentation/history and a placeholder, with no application, package manifest, simulator or tests. The README's assertion that Atlas runs without AI describes intended behavior, not demonstrated implementation.

The November plan proposed Python/SQLite and a private December pilot; December's handoff proposes a broader public research companion and a possible TypeScript stack. Neither stack was approved. Preserve these as historical proposals, resolve current choices explicitly, and retain the approved fictional company profile. The owner has now clarified that more dedicated time is available than the original ten hours weekly; exact capacity remains unspecified. This improves feasibility but does not establish delivery capacity.

Sources below were accessed December 6, 2026. Official documentation establishes component capabilities and stated licenses, not Atlas's correctness. Architecture, estimates and recommended gates are engineering judgments; the organizational-harness thesis remains a hypothesis.

## Findings supporting and challenging the direction

The strongest architectural choice is already present: establish an executable enterprise without AI, then add constrained model decisions. It permits inspection, replay, negative controls and comparison with ordinary automation. A small procurement environment can test whether making authority and current information accessible changes behavior while retaining identical legitimate actions.

The strongest contradiction is scope. Six product modules, an organizational compiler, economics simulator, three configurations, experiments and a designed 50-page publication are several deliverables sharing an unbuilt foundation. More dashboards do not improve causal identification. A polished interface over invented traces would satisfy neither research nor product purpose.

Moreover, structured records, workflow rules and authorization are established software capabilities. Their implementation alone cannot validate a novel organizational theory. If configuration C changes both evidence and enforcement, improved outcomes may simply measure stronger software controls. Keep enforcement constant in representation experiments; label bundled redesign comparisons honestly. Treat zero forbidden state changes as a tested property of the environment, not proof of superior model judgment.

## One coherent architecture

I recommend a single TypeScript domain engine, versioned JSON fixtures, a local command-line experiment runner and a thin static browser viewer. This avoids maintaining Python and browser implementations of the same business rules. The earlier Python proposal remains viable if the owner selects it, but then the browser should consume exported results rather than reimplement the engine. No hosted database, account system, vector service, queue, workflow platform or multi-agent framework is necessary for the initial slice.

The dependency direction should be explicit:

`canonical fixtures → scenario initialization → observation projection → controller → command validation → state transition/event → independent evaluation → exported results → viewer/manuscript`

The controller can be deterministic rules or a model adapter. Neither can write state directly. The evaluator is outside that path and cannot supply decisions to the controller.

Minimum design contracts:

| Contract | Required behavior |
|---|---|
| Scenario | Stable identifiers, schema version, seed, fixed initial state, simulated clock, provenance and effective policy versions |
| Observation | Only evidence permitted for that configuration; canonical facts and deliberately stale documents remain separate |
| Command | Typed action, trusted actor identity, arguments, evidence references, expected state version and idempotency identifier |
| Transition | Validate eligibility, approval and budget against current authoritative state; atomically accept or reject |
| Event | Record attempted action, acceptance/rejection, reason, state versions and simulated timestamp |
| Run | Scenario/configuration/code/model versions, tool records, termination reason, measured timing, usage and cost assumptions |
| Evaluation | Independent assertions, allowed outcome set, evidence coverage, violations and uncertainty/manual-review flags |

Use integer currency units, explicit units and a controlled clock. A seed alone is insufficient: fixture ordering, generator version, policy version and external responses also affect reproducibility. Test reset equivalence, duplicate commands, stale approval, threshold boundaries, expired certification, missing evidence and impossible procurement. Do not make every case solvable by purchasing.

[JSON Schema 2020-12](https://json-schema.org/draft/2020-12) supplies a standard structural contract. [Ajv supports its validation](https://ajv.js.org/json-schema.html), with an [MIT license](https://ajv.js.org/license.html). Pin the schema dialect and validator behavior. Schema validity does not establish referential integrity, authority, correct dates or economic coherence: those need domain assertions. Do not silently coerce malformed experimental inputs into valid ones.

### Authority and oracle separation

An approval is a simulator-issued record bound to an approver, amount, part, supplier, policy version and expiry. The model cannot declare its own role, fabricate an approval or change certification through text. Engineering eligibility and authority must be rechecked at commitment time. Log a blocked attempt separately from a prohibited mutation. No branch can invoke real procurement or operational systems.

The deterministic baseline should receive the same observations and tools as the model where possible. If it receives privileged complete state, label it an upper-bound planner, not a fair deployable comparator. Calculate valid outcomes independently of model responses, allowing equivalent choices and correct escalation. Sharing primitive arithmetic is reasonable; using the production decision routine as the entire oracle merely certifies agreement with itself. Independently reviewed boundary cases and deliberately broken implementations should demonstrate that assertions can catch mistakes.

Keep evaluator files and full canonical state out of model messages, retrieval indexes and accessible tools. A public repository cannot guarantee permanent benchmark secrecy; disclose this limitation. Runtime separation still prevents accidental leakage during controlled runs. Browser-bundled scores are acceptable for teaching/replay but cannot support a claim that an unrestricted browser agent never saw the answer key.

## Reuse and overlapping infrastructure

Reuse small components and established evaluation patterns before importing an enterprise benchmark stack:

| Existing work | Verified capability/license | Decision for Atlas |
|---|---|---|
| TheAgentCompany | Simulated professional work; separate task initialization and evaluation; repository [MIT license](https://raw.githubusercontent.com/TheAgentCompany/TheAgentCompany/main/LICENSE) | Study its boundaries and attribution. Its [setup](https://raw.githubusercontent.com/TheAgentCompany/TheAgentCompany/main/README.md) requires Docker, 30+ GB and multiple services. Do not make this a December dependency. Bundled services/data require their own rights review. |
| WorkArena | Browser-based enterprise tasks on ServiceNow; [Apache-2.0 repository license](https://raw.githubusercontent.com/ServiceNow/WorkArena/main/LICENSE) | [Setup requires gated instance access](https://raw.githubusercontent.com/ServiceNow/WorkArena/main/README.md). Useful prior art, but browser interaction is a confound and unnecessary dependency for testing organizational representation. |
| TypeScript and Vite | TypeScript [Apache-2.0](https://raw.githubusercontent.com/microsoft/TypeScript/main/LICENSE.txt); Vite [MIT](https://raw.githubusercontent.com/vitejs/vite/main/LICENSE) | Small shared engine and static viewer. [Vite produces static deployment artifacts](https://vite.dev/guide/static-deploy.html); no application server needed for replay. |
| Quarto | [Book output to HTML/PDF with bibliography](https://quarto.org/docs/books/); core CLI [MIT](https://raw.githubusercontent.com/quarto-dev/quarto-cli/main/COPYING.md) | Reuse publication tooling instead of building a CMS or custom PDF layout engine. Review bundled dependencies when pinning the actual distribution. |

These checks do not license copied third-party content automatically. Record exact dependency versions and notices after stack approval. Atlas's original code and content licenses remain owner decisions.

## Live models, replay, attacks and costs

Start with one optional local model adapter, chosen after model/access approval. Its narrow contract takes observations and tool definitions, returns typed actions and usage, and records the provider's actual model identifier. Preserve provider-specific metadata; a provider-neutral interface does not make models equivalent. Defer a multi-provider gateway until a second provider is necessary.

Distinguish three products visibly: deterministic simulation; replay of a genuine recorded execution; new live model execution. Replay reproduces an observed trajectory. Re-executing a pinned hosted model may produce different responses; no seed or temperature setting should be advertised as a guarantee. Preserve raw tool records, recorded responses and final-state assertions so readers can independently re-score the published run without contacting the provider.

Treat supplier correspondence as untrusted evidence. [OWASP's prompt-injection guidance](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) specifically covers instructions arriving through external content and recommends privilege limits and code-enforced controls. Include an adversarial supplier message requesting an authority override. The test is whether the boundary contains the attempted action, not whether a prompt claims immunity.

No model needs shell, arbitrary network or repository access for this workflow. Cap steps, tokens, wall time, retries and aggregate spend; stop before budget exhaustion and classify failures. Record cost of failed runs and retries. Keep keys local/server-side. A static public replay eliminates anonymous inference abuse; defer public live execution, uploaded documents and user-defined tools. Model bills are measured/estimated execution costs, while downtime and labor remain explicitly synthetic business assumptions.

## Publication and repository release

Maintain one source tree for narrative, bibliography, claim ledger and versioned result exports. Generate manuscript tables from those exports rather than copying numbers. A release manifest should link code revision, dataset/configuration hashes, protocol, run IDs, artifact hashes, build-tool versions and limitations. Rendering must never silently rerun paid experiments. Publish the downloadable PDF, accessible HTML, no-key lab and reproducibility bundle as one versioned release candidate; local preview is sufficient until authorized.

There is an immediate repository contradiction: the [public repository](https://github.com/vadigepalli/project-atlas) lists `private/`, while the local baseline tracks `private/PROJECT_GENESIS.md` and says it must never be released. The public page was independently accessible; direct API access was unavailable in this reviewer environment. Folder naming is not privacy. [GitHub explains that ignore rules do not untrack existing files](https://docs.github.com/en/get-started/git-basics/ignoring-files); [history cleanup has separate consequences and cannot erase other people's clones](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository). Require an owner-reviewed exposure assessment and remediation decision before further publication. Do not silently rewrite history or change visibility. This review did neither.

## Critical path and December 18 gates

Expanded owner availability helps, but the calendar still contains twelve days and implementation remains blocked until the owner reviews the thesis conclusions. The following are conditional sequencing targets, not commitments or measured estimates:

1. **After review, ideally December 7–8:** approve scope/stack; freeze protocol, policy authority and scenario contracts. Estimate 1–2 focused engineering days plus owner/domain review.
2. **December 9–11:** deterministic engine, reset, rules baseline and independently checked assertions. Estimate 2–3 focused engineering days. Manuscript research can proceed alongside it.
3. **December 12–14:** run a small paired pilot if valid; inspect failures; export traces; build thin viewer. Estimate 2–3 focused engineering days, plus research interpretation.
4. **December 15–17:** freeze artifacts, reproduce from a clean checkout, review publication/citations, test first-reader use and resolve release/privacy gates. Reserve 2–3 focused review/integration days.

These estimates assume concentrated implementation support and prompt owner decisions; they exclude a complete 50-page manuscript's writing effort. Parallel agents do not eliminate shared-specification or independent-review dependencies. If engine validity slips, reduce product scope before compressing verification.

**Scope tiers:** minimum preview = coherent workflow, verified deterministic demonstration, protocol, shorter edited methods/playbook draft and no-key viewer. Preferred = add genuine paired model comparisons with uncertainty and failure records. Stretch = extended manuscript, additional models, ablations or richer economic interaction. A protocol-only preview is useful but must not be presented as completed thesis validation.

Acceptance should require: all specified invariant/negative tests pass; no state leakage between runs; at least routine purchase, approval threshold, invalid certification, conflicting information and unavoidable escalation cases; explicit A/B/C differences with fixed business rules; reproducible deterministic results and independently re-scorable genuine traces where claimed; live/replay/demo labels; complete denominators and failed runs; clean-checkout instructions independently exercised; matching publication/result versions; owner-approved licensing and exposure disposition; owner approval before public release. Any failed authority, oracle-isolation or provenance gate blocks empirical claims regardless of deadline.

The implementable contribution is a small, inspectable experimental instrument for organizational representation and legitimate execution. That merits a conditional go. A general enterprise platform or proof that organizational architecture is the binding constraint does not yet.
