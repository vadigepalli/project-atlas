# Browser QA — Atlas Lab local working build

**Date:** December 6, 2026. **Result:** 22 automated browser checks passed across two viewport projects; no uncaught JavaScript errors in the exercised paths. This record covers a local working tree on `codex/atlas-enterprise-build`, not a public deployment or release approval.

## Environment and reproduction

Tests: `tests/browser/atlas.spec.ts`, run through `npm run test:browser` using the installed Google Chrome channel in headless mode. Desktop viewport: 1440 × 1000. Mobile-emulated viewport: 390 × 844 with touch/mobile settings. Base URL: `http://127.0.0.1:4173`.

Start the local development server in one terminal with `npm run dev -- --port 4173`, then run the browser suite in another. The test configuration expects that server to be running. Chrome launch required the permitted elevated local execution path on this machine; the initial restricted attempt failed before any application test executed. That launch failure is not counted as an application defect or a passing test.

## Covered behavior

| Area | Verified behavior |
| --- | --- |
| Six-area navigation | Enterprise, workflows, organizational design, laboratory, economics and playbook routes render; evidence labels remain visible; document width does not exceed the viewport in the tested states. |
| Enterprise exploration | Nine functions and twelve assets; Finance drill-down exposes five processes; region filter narrows assets; accounts-payable link opens the correct workflow detail. |
| Enterprise value flows | Three connected value flows and five leadership perspectives render; selecting customer billing or supplier selection opens the correct mapped process. |
| Workflow discovery | Twenty initial mapped processes; text search narrows results and handles no match; function filtering returns the intended five-process subset. |
| Procurement | Scenario selection; buyer's unauthorized purchase blocked; self-approval blocked; separate authorized actor approves; buyer commits under bound approval; event history and purchase exported; reset clears prior state; conventional baseline completes. |
| Representation inspection | A/B/C expose distinct observation text while retaining current policy; the UI explicitly identifies reordered records, ordered sections and structured serialization as a narrower teaching pilot; visible source inspection does not expose named solution/scorer fields; fixed-control and untested-hypothesis caveats present. This is not a comprehensive leakage audit. |
| Deterministic experiments | Sixty actual executions across twenty scenarios and three conventional strategies; table and export present; nested run/evaluation records checked; zero model calls and inference cost; no model-reliability claim. |
| Economic counterexamples | Full downtime payment and an unchanged critical path remove modeled revenue benefit; an out-of-range fraction is rejected by native form validation; exported assumptions preserve the last valid state and illustrative label. |
| Case-derived economics | Loading `tradeoff-01` supplies 74h versus 20h restoration, $55,000 incremental acquisition cost and the correct contract fraction while preserving preparation/maintenance/review allocations. Removing those allocations yields the stated conditional $408,500 difference; negative incremental cost is accepted. All values remain synthetic. |
| Publication | Chapter content renders; six template cards; substantive manuscript and template downloads; printable manuscript popup; repaired claim-ledger link downloads the actual ledger. |
| Local private-file boundary | Direct requests for `/private/PROJECT_GENESIS.md` and `/.git/config` returned HTTP 403 from the local development server. This does not remediate existing public repository history. |

The eleven scenarios above run in both viewport projects: 22 tests total. The final run completed with 22 passed in 5.7 seconds. This timing is a test-run observation, not a performance benchmark for the application or models.

## Findings and fixes verified

The first application run passed 15 of 16 tests and found a four-pixel horizontal overflow on the initial 390-pixel enterprise view. The fleet cards' intrinsic minimum width expanded the two-column grid. The application owner changed the grid to zero-minimum fractional tracks and allowed cards to shrink. The final suite verifies no page-level overflow on the exercised routes.

A manuscript integration review identified relative source links that could resolve to the application shell instead of the intended document. The application owner converted those links to build-managed downloadable assets. The claim-ledger download is exercised by the final suite.

Final serialization-label assertions were synchronized with the interface after its research-scope clarification. The additional value-flow and scenario-derived economics tests passed in both viewports.

The experiment export subsequently changed from direct runs to `{run, evaluation}` entries when independent scoring was added. Test assertions were updated to inspect that declared schema and validate evaluator booleans. This intermediate assertion mismatch was not treated as missing scenario data.

Desktop screenshots and mobile viewport captures were produced locally under `artifacts/browser/` for inspection. Mobile full-page image stitching was not relied upon; DOM widths and viewport captures supplied the layout check. Screenshots are local QA artifacts, not reader research or publication exhibits.

## Snapshot identification

These hashes identify files at the passing run/report checkpoint. Later changes require the relevant tests to run again; they do not inherit a passing result automatically.

| File | SHA-256 |
| --- | --- |
| `src/main.ts` | `6017ad1fb0d08fe4b74d5c6f5d937610aa998025da812704f252a832ac00e43d` |
| `src/style.css` | `ebf26ef165454f94b71251e0c4265a1eca0f7c95686250e35f205881f97bb738` |
| `tests/browser/atlas.spec.ts` | `8931243406f6e1758903493d995f91b1e28e7bb267488b90b4b4548c9b34ada7` |
| `playwright.config.ts` | `8e3a0a2c72d5c9e8eedb39036e2665c7ccd99240663a788372cd32be7a6babf2` |

## Limits and remaining evidence

These tests do not establish offshore domain validity, production authentication, real procurement safety, empirical AI performance, financial returns or learning effectiveness. They do not constitute a complete accessibility, security, cross-browser or physical-device audit. They exercise Chrome desktop and mobile emulation against the local development server, not a deployed hosting configuration.

No external services, live models or paid APIs were called. The existing repository-history exposure remains a separate release issue. Before release, repeat the relevant checks against the actual release build, independently exercise reproduction instructions, complete source/licensing review, and obtain owner publication approval.

Manuscript §6.6 now reflects the implemented local build while retaining the absence of live-model results, external domain review and reader-learning validation.

## Later run — December 6, branch `codex/atlas-operating-lab`

The record above describes 22 checks on the earlier `codex/atlas-enterprise-build` tree and is kept as history. Current state on this branch: `tests/browser/atlas.spec.ts` (11 tests) and `tests/browser/operating.spec.ts` (9 tests), each at desktop 1440 × 1000 and mobile 390 × 844, 40 runs in total, all passing on Chromium 158 with the committed configuration. At `ee81b33`, before the review fixes, the same environment gave 27 of 30. See `INDEPENDENT_REVIEW_2026-12-06.md`.

Reproduce with `npm run dev -- --port 4173` in one terminal and `npx playwright test --trace off` in another. The development server is required: the private-file test depends on its deny rule.
