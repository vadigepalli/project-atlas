# Project Atlas chat handoff — December 6, 2026

This is a working record of the Project Atlas decisions and substantive outcomes in today's visible conversation. It summarizes the discussion; it is not a verbatim export of every assistant turn. It excludes hidden reasoning and system instructions. Earlier project history is preserved in `journal/`, `DECISIONS.md`, `STATUS.md`, and the research review records.

## Chronological record

### Direction and ambition

**User:** Asked what questions the project was missing and how to make the work meaningfully more ambitious with two weeks and ample agent capacity, judged by value to at least 1,000 people.

**Discussion outcome:** Shift the ambition from producing more pages or features to helping enterprise leaders and AI delivery teams make a better operating decision together. Make Atlas an inspectable enterprise where people can follow connected consequences, challenge assumptions, and rehearse redesign. Count qualified usefulness separately from visits, downloads, or agent praise. The 1,000-person outcome needs actual access and evidence; token volume cannot guarantee it.

**User clarification:** Distribution was not the kind of ambition being requested. Focus on the product and the work itself; distribution can be addressed later.

**User decision:** Keep the original broad enterprise vision, apply review rigor, and build an ambitious connected experience. The three primary decisions are restoring operations, redesigning recurring work, and allocating investment. Procurement remains the first deep example.

### Operating product and design

**User:** Authorized a swarm across three operating designs, one connected enterprise episode, and an executable paper, preserving existing work and targeting December 18.

**Product direction:** Show current work, AI assistance inside current work, and a selected redesign of work and authority. A single synthetic offshore enterprise episode connects an equipment failure, procurement and operations decisions, restoration, recurrence, and investment. The experience should preserve state and consequences, compare matched conditions without a universal winner, record predictions and counterexamples, and produce a reusable decision brief.

**User:** Strongly emphasized that the application must not look “vibe coded.”

**Design response:** Replace the generic card-and-form flow with a compact operating workspace: episode, matched comparison, and decision brief; visible dependencies and business state; clear decision costs; keyboard-accessible tabs; responsive behavior; consistent visual language across preserved areas. The independent design review found the direction ready for owner review while identifying mobile refinements and explicitly stating that no human design validation has happened.

### Evidence and safeguards

The model is deterministic and synthetic. Three designs, five conditions, and stated cost/time assumptions are inspectable. There are no live model calls. One policy can make conventional redesign preferable under heavy review; the physical-bottleneck condition can remove the modeled service advantage. These are counterexamples within the declared simulation, not offshore operational evidence or measured AI performance.

The adversarial review led to corrections for inventory lead time, rejected-input replay, export bounds, delegation scope, support costs, and truthful quiet/escalation states. The original procurement engine, study protocol, review packs, claim ledger, enterprise profile and 49-page manuscript remain preserved.

### Finalization and current state

The integrated edition includes the operating engine, three designs, connected episode, comparison and brief tabs, local export/replay, reproducible fixtures, companion paper, walkthrough, adversarial reports, and shared Codex/Claude repository instructions. On December 6 it was committed locally on `codex/atlas-operating-lab` as `02b273d` (`Build connected enterprise operating lab`). No push, merge, publication or deployment occurred.

Verified: 84 unit tests passed; TypeScript/Vite build passed; 30 synthetic episode runs across 10 matched comparisons reproduced and replayed exactly; focused operating browser checks passed 8/8 desktop/mobile runs. A final 30-test browser sweep could not start Chrome in this environment (`SIGABRT` before tests ran), so the full browser regression remains unverified. This is recorded in `docs/OPERATING_LAB_VERIFICATION.md`.

The December 18 target remains a release decision date. Owner review, human/domain validation, privacy and licensing review, and any authorized live-model research remain open gates. The local preview used during this work is `http://127.0.0.1:4173/#operate` while its server remains running.

## Current project files to read first

1. `AGENTS.md` and `CLAUDE.md` — shared operating instructions.
2. `PROJECT_CONTEXT.md`, `STATUS.md`, `ROADMAP.md`, `DECISIONS.md` — intent, state, timeline, and superseding decisions.
3. `docs/OPERATING_LAB_DESIGN.md`, `docs/OPERATING_LAB_WALKTHROUGH.md`, `docs/OPERATING_LAB_VERIFICATION.md` — product and evidence boundaries.
4. `docs/OPERATING_PRODUCT_REVIEW.md`, `docs/OPERATING_LAB_ADVERSARIAL_REVIEW.md` — review findings and limits.
5. `publication/operating-lab.md` and preserved `publication/playbook.md` — companion argument and original manuscript.

Do not include `private/PROJECT_GENESIS.md`, source book files, credentials, or hidden reasoning in any external handoff. Treat project claims as synthetic unless their evidence is explicitly documented.
