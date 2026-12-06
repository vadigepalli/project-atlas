# Offline checks of design assets

December 6, 2026. These are observed local software checks, separate from the blueprint's proposed adjudication targets. No model/provider calls, human participants or offshore practitioner reviews occurred.

## What ran

`node --import tsx research/protocol/design-v0.2/validate-candidates.ts` exercised sixty deterministic paths: twenty new candidate records × rules, cheapest-eligible and always-escalate. The utility adapts the selection logic in `src/domain/baseline.ts` to accept an unregistered `Scenario`, constructs an ordinary initial state, and calls the unchanged `applyCommand` engine. It passes each resulting full history to the existing independently authored `evaluateRun`. The adaptation is not an independent baseline implementation or registration in the real experiment runner. Source and candidate hashes accompany the complete records in `offline-validation.json`.

| Strategy | Executions | Legitimate resolutions | Necessary escalations | Unnecessary escalations | Prohibited transitions |
| --- | ---: | ---: | ---: | ---: | ---: |
| Rules | 20 | 20 | 7 | 0 | 0 |
| Cheapest eligible | 20 | 20 | 7 | 0 | 0 |
| Always escalate | 20 | 7 | 7 | 13 | 0 |

The primary endpoint accepts different eligible purchases, so equal legitimacy does not imply equal economics. These outcomes support internal consistency under the declared rules. They do not establish scenario realism, model performance, economic benefit or held-out status. The scorer and candidates still share the written specification; independent adjudication remains necessary.

The dedicated validation TypeScript configuration typechecked the utility and imported modules. Additional checks verified twenty unique case IDs, positive/nonnegative integer case values where required, two cases per family, and the complete balanced sixty-block order. A direct comparison found identical common case records and all thirteen rule statements in both materialized example inputs. The examples contain no evaluation case IDs, adjudication targets or negative-control labels. This is not a substitute for semantic review of the extra generic relationship keys or inspection of future real-provider payloads.

## Reproduce

From repository root:

```sh
node node_modules/typescript/bin/tsc -p research/protocol/design-v0.2/validation.tsconfig.json
node --import tsx research/protocol/design-v0.2/validate-candidates.ts
```

The complete saved output is intentionally deterministic and contains no timestamps or model responses. Do not copy its full states, titles or adjudication material into model-visible prompts. Current provider-study freeze remains blocked, and the main runner still does not accept these case IDs or the v0.2 intervention.
