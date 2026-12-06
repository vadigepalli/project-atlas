# Editorial revision verification

December 6, 2026. Builds on `9c4c042` without changing procurement rules, scenario values, evaluator or experiment execution. This is a local manuscript/template revision, not an approved publication.

- Read the original Josh article directly in the browser; attribution and the source-access amendment identify it as practitioner guidance using a hypothetical company.
- `node --import tsx --test tests/content.test.ts`: 4 passed. Existing content reconciliation and artifact-boundary checks; no new tests mirroring prose.
- `npm run build`: typecheck and static production build passed after the content/claim updates. Final render-script changes receive a fresh build check before saving.
- Local browser: revised executive opening and all three takeaway questions rendered; discovery chapter displayed the original-source link, prediction exercise and working-session table. Downloaded workflow worksheet contains the new practical prompts.
- PDF: 40 tagged A4 pages, 11,468 whitespace-delimited words. Inspected contents, opening, takeaway page, working-session table and transfer exercise. Exercises and the three-question list now stay together; page text inspection found no empty pages.
- Manuscript SHA-256: `edbd0b26fc53fda131d7f7ee9a86297d9f1606bfdaaa206e20d25168c1a14ebf`.
- Approved profile remains unchanged. No private voice-reference business details were copied. Source archive and previous release packet remain unchanged; new outputs have their own editorial-revision folder.

The initial 62-test and 22-browser results remain documented at their original checkpoint; this revision does not claim to have rerun the entire suite. No live models, reader study, domain validation, push, merge or publication occurred. A full voice line edit and owner voice assessment remain open.
