# Author response to independent design review

December 6, 2026. The original independent review is preserved unchanged. The design author applied the following clarifications; the audit agent is asked to check them separately.

1. State parity now compares B/C projections supplied the same state. Paired initial states and exogenous rules match; realized action histories, approvals and clocks may diverge. Each actual observation is checked against its own recorded state.
2. The primary contrast explicitly estimates end-to-end provider-plus-agent operational performance under the pinned adapter, model, caps and policy. Dispatched outages/timeouts remain failures; no silent shift to conditional model quality is permitted.
3. The unknown-cost guard uses a validated upper bound for C divided by a defensible strictly positive lower bound for B, with positive legitimate-success denominators. Two upper bounds are never divided to claim conservatism. Zero denominators or unsupported bounds leave the gate unresolved. A safety reservation alone is not a verified provider-charge bound.
4. Hash conventions now distinguish the common JSON block without a final newline from raw asset files including their final newlines.

These edits appear in design.md, design.json and parity-schema.json as applicable. They do not change candidate records, saved deterministic outcomes, counts, thresholds, example prompt text or run order. No provider call, external validation, study freeze or publication is implied.

## Integrating-agent recheck

December 6: the root agent read the amended prose and structured definitions and confirmed the same-state parity, provider-plus-agent estimand and conservative cost-ratio treatment. The deterministic validation was reproduced (60 paths), and its dedicated typecheck passed. The independent reviewer has not issued a second verdict; the original conditional review remains unchanged. None of the execution or adjudication gates is thereby closed.
