# Independent clean-source reproduction

December 6, 2026. Temporary export: `/private/tmp/atlas-clean-review-wx167017`. No source repository edits.

Exported 66 source/documentation files, excluding private/, .git/, node_modules/, dist/, output/, outputs/, artifacts/, test-results/, playwright-report/ and .env files. No symlinks were copied. Input file hashes are in CLEAN_EXPORT_MANIFEST.json.

Commands from the clean export:

- `npm ci --offline`: exit 0; installed 27 packages from local cache. No live network required.
- `npm test`: exit 0; 62 tests passed, zero failed/skipped.
- `npm run build`: exit 0; TypeScript check and Vite production build passed.
- `npm run baseline`: exit 0; 180 deterministic executions, zero model calls.

Baseline semantic digest: `4273d5466ae7afe709724108395db4c3df0ba377353249e6c602a290d369520d`. Exact match to expected digest `4273d5466ae7afe709724108395db4c3df0ba377353249e6c602a290d369520d`. Rules and cheapest each had 60/60 legitimate resolutions; always-escalate had 18/60, with 42 unnecessary escalations. These are deterministic development checks, not AI outcomes.

Baseline emitted a nonfatal Git diagnostic because .git was deliberately excluded; manifest records revision unavailable and working-tree status null while source hashes remain recorded. No provider calls, publication, deployment or browser study was performed. Dependencies came from the existing cache, so this does not test a fresh network install. npm's offline audit message is not an independent security audit.

Source/code drift during reproduction: none across src/, tests/ and scripts/; generated timestamp metadata differs by design.
