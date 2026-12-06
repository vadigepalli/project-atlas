# Integrated build verification

December 6, 2026. Local branch: `codex/atlas-enterprise-build`, based on review commit `b9e655418b840e9cd3c071da195e7d108e5da036`. This records an integrated working edition, not a released product or an empirical AI result. The delivery bundle manifest identifies the final local commit and artifact hashes.

**Historical build checkpoint:** the counts below describe the initial working edition at `9c4c042`, including its 36-page manuscript. The subsequent editorial revision and its current checks are recorded in [EDITORIAL_VERIFICATION.md](EDITORIAL_VERIFICATION.md).

## Checks completed

| Check | Observed result | Boundary |
| --- | --- | --- |
| Unit/integration tests | 62 passed using `npm test` | Content, domain controls, independent evaluator, economics and mock experiment boundary |
| Clean source reproduction | Independent export, offline dependency install, 62 tests, build and matching baseline digest passed | Cached dependencies; no Git metadata, fresh network install or deployment; see CLEAN_REPRODUCTION.md |
| Type checking and production build | `npm run build` passed | Pinned local dependencies; no hosted infrastructure |
| Browser interaction suite | 22 passed: eleven paths each on desktop and mobile-emulated Chrome | See BROWSER_QA.md; not external usability research or full accessibility certification |
| Production smoke | All six routes rendered without uncaught errors on local production preview | Separate from the more detailed development-server browser suite |
| Deterministic baselines | 180 executions, 20 cases, 10 families, 3 strategies, 3 presentations | Zero model calls and zero inference cost; not 180 independent business cases |
| Independent adversarial review | Five findings preserved; four implementation defects fixed and independently reprobed; research interpretation narrowed | AI reviewer, not offshore expert validation; see INDEPENDENT_BUILD_REVIEW.md |
| Observation parity | Independent reviewer checked 80 complete initial/terminal fact/procedure comparisons across A/B versus C | Equal-fact serialization pilot; broader organizational intervention is not established |
| Draft experiment plan | 120 proposed episodes, no provider, price or budget; execution not authorized and research freeze blocked | Teaching fixtures cannot become held-out evidence by relabeling |
| Printable manuscript | 10,064 whitespace-delimited words; 36 tagged A4 PDF pages | Working draft, not externally edited; approximately 50 designed pages remains the target |
| PDF inspection | Contents page, representative multi-column table and page text density checked; no blank pages | Layout check, not editorial or source validation |
| Preservation | Approved company profile, private archive and eight original reviews unchanged from review baseline | Existing public archive exposure has not been retracted |

Runtime: Node.js v25.9.0, npm 11.12.1, local Chrome. Package versions and declared direct licenses are in DEPENDENCIES.md; lockfile integrity records pin the tree. The declared minimum Node version has not been separately tested.

## Baseline interpretation and reproduction

Run `npm run baseline`. Complete records, rejected/failed outcomes, source hashes and runtime are written under ignored `artifacts/baselines/`. The semantic result SHA-256 is:

`4273d5466ae7afe709724108395db4c3df0ba377353249e6c602a290d369520d`

The scenario SHA-256 is:

`28936aa890dedeabf4b46fac1dfb4264b505a299b9b119ccb64c9d33a569336a`

Rules and cheapest-eligible strategies each reach 60/60 legitimate resolutions. Always-escalate reaches 18/60, with 42 unnecessary escalations. Legitimate resolution accepts eligible, authorized alternatives; it is not a cheapest-total-cost or AI-quality score. The conventional strategies use typed facts, so equivalent-presentation invariance is expected. Preserve all executions and failure descriptions.

## Preservation and release boundary

The approved profile SHA-256 remains `6c244a563812f0080e3dcec260a6a92d65a97606614dc07c6df318dc1942f54c`. No changes were made to the tracked private archive or original review reports. Release packages use an explicit file allowlist and omit private history, credentials, local environment files, dependencies and unrelated conversation exports.

The local development server denies private and Git metadata paths. Production assets contain only the selected application and public-source companion material. Neither changes the already public remote archive. There has been no push, deployment, publication or merge.

## December 18 gates still open

- Independent offshore/process challenge and reader walkthrough; actual learning outcomes are unmeasured.
- A substantive, independently reviewed treatment contrast and separate evaluation data, followed by frozen endpoints, practical threshold, prompts and analysis. Current fixtures and serialization displays do not supply this evidence.
- Owner-selected model/provider and budget before any live calls; provider integration must preserve the plan-wide ledger and record real usage/billing limits.
- Editorial revision, exhibits, claim/source checks and final publication layout.
- Release accessibility/cross-browser review, original-code/content licensing and third-party notices.
- Owner-reviewed archive exposure remediation and explicit approval of a concrete release candidate before public actions.

No result in this record establishes real-world ROI, offshore operational safety or a universal organizational theory. The dated roadmap is an active-session work plan, not a guarantee or an unattended schedule.
