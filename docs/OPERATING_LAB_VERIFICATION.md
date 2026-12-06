# Operating lab verification — December 6, 2026

## Result

The operating lab is integrated into the existing Atlas Lab application on `codex/atlas-operating-lab`. It is a deterministic, inspectable teaching model and owner-review edition. It does not claim real-world operating validity, observed AI performance, or learner impact.

## Checks completed

- Unit suite: 84 tests passed, including 12 episode-engine tests and 10 separately authored adversarial tests.
- Browser suite: the focused operating-workspace suite passed 8/8 desktop/mobile runs. The final 30-test regression could not launch Chrome in this environment; all cases failed at browser startup (`SIGABRT`) before test code ran. This is an environment limitation, so the full browser regression remains unverified.
- Build and typecheck passed.
- Reproduction runner generated 30 episode runs and 10 matched comparisons across five conditions, three designs and two policies. Export/replay integrity passed for every generated run.
- Adversarial finite-path review exercised 3,360 valid completed choice paths. This is software-path coverage, not 3,360 independent business cases.
- Independent design review inspected desktop and mobile screens, keyboard tab movement, quiet-period, reserve-stock and escalation states. Corrected findings were rechecked. Review report: `OPERATING_PRODUCT_REVIEW.md`.
- `git diff --check` passed. Original manuscript, company profile and private genesis archive hashes were checked and remained unchanged. Existing domain engine, experiment protocol, review packs and claim ledger have no changes.

## Interpretation and limits

The three designs, inputs, costs, delays and all outcomes are synthetic. AI assistance is represented by declared assumptions; there are no live model calls. Results depend on the stated episode rules and should be used to inspect trade-offs, not as procurement, safety, financial or offshore operating advice. The mobile comparison requires horizontal scrolling, and the first action remains below the opening viewport on smaller screens. A human owner review, domain review, privacy/licensing review and authorized external study remain future gates before any public release.

The executable argument is in `../publication/operating-lab.md`; its model specification is in `OPERATING_LAB_DESIGN.md`. Reproduction command: `npm run operating:reproduce`.
