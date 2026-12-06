# Claude Code pickup prompt

Paste the following into Claude Code after opening the supplied repository snapshot:

```text
Continue Project Atlas from this repository. Start by reading AGENTS.md, CLAUDE.md, PROJECT_CONTEXT.md, STATUS.md, ROADMAP.md, DECISIONS.md, docs/CHAT_HANDOFF_2026-12-06.md, docs/CHAT_TRANSCRIPT_2026-12-06.md, docs/OPERATING_LAB_DESIGN.md, docs/OPERATING_LAB_WALKTHROUGH.md, docs/OPERATING_LAB_VERIFICATION.md, and the two operating-lab review reports. The transcript preserves the visible user prompts and substantive assistant answers from today's conversation, including the earlier model's discussion. Treat current repository state and decision files as authoritative where historical conversation proposals differ.

The direction is owner-approved: preserve the broad synthetic enterprise, use procurement as the first deep example, and extend Atlas Lab into an ambitious, carefully designed operating workspace. The current integrated edition has three operating designs, a connected enterprise episode, matched comparisons, a decision brief, replayable synthetic scenarios, and an executable companion paper. The target remains December 18, 2026.

Preserve the existing enterprise profile, procurement engine and study, claim ledger, review packs, and 49-page manuscript. Do not broaden the simulation beyond the approved connected episode without a reason grounded in user value. Keep assumptions and outcomes visible, include adverse cases, and never claim synthetic results as real operational or AI evidence. No live model provider or spend is authorized yet. Do not push, merge, publish, or deploy without explicit approval.

First inspect the current git branch/status and the owner-review feedback. Confirm the reported verification against the current checkout. The 84-unit-test suite, build, and deterministic 30-episode/10-comparison replay passed. Focused operating browser checks passed 8/8; the final 30-test browser regression could not launch Chrome (startup SIGABRT) and remains unverified. Do not report it as passing. Then propose the highest-value next step toward the December 18 release decision, with concrete acceptance criteria and risks. Work on a separate codex/ branch and update STATUS.md, ROADMAP.md, and DECISIONS.md as appropriate. Keep the product polished and deliberate; avoid generic AI-generated UI patterns.
```
