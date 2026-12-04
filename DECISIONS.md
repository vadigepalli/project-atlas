# Decisions

| Date | Decision | Why |
| --- | --- | --- |
| 2026-11-30 | Atlas is a fictional offshore drilling contractor: one segment, 12 rigs, about 3,200 people, about $1.3B revenue | Far from the owner's day job; downtime has a dollar price, so AI improvements can be valued in money |
| 2026-11-30 | Thin slice first (equipment failure → procurement → approval), then the context experiment; no factbook-first, no portal | Gets a result by mid-December; the enterprise grows as experiments demand |
| 2026-11-30 | Experiment answers are computed by simulation rules | Avoids the richest-context arm winning by construction |
| 2026-11-30 | The owner directs; agents write the code and explain it | The owner must understand and be able to explain everything |
| 2026-11-30 | Applied focus: each week yields one question, one build, one number, one takeaway | Serves both leaders and builders, and the owner's own learning |
| 2026-11-30 | Atlas may be released later; `private/` never is, and nothing outside it names a real reference company or employer | Keeps a clean line between the fictional company and its inspiration |
| 2026-11-30 | December stays private: no posting, no external users | Pilot first |
| 2026-11-30 | Company first: a one-document profile (four functions, their processes, P&L, leadership), then an AI opportunity map, then build | The company is the fixed stage for 52 weeks of problems; the profile stays at scaffold depth |
| 2026-11-30 | The project doubles as a published playbook for AI transformation, told through Atlas | Readers get the method and the builds together; realism and stated limits keep it credible |
| 2026-12-04 | Direction changed to a standalone long-form piece on the enterprise as the agent's harness, with Atlas as the experiment; the weekly-tools plan, the playbook framing and the book-sequel idea are dropped | The owner's separate working thread reached this through several rejected alternatives; it has the clearest open contribution |
| 2026-12-04 | The piece is solo, is not a sequel to the earlier book, and avoids that book's vocabulary | Avoids ownership conflict |

## Proposed, not yet decided

| Topic | Proposal |
| --- | --- |
| Stack for the pilot | Python with SQLite and plain scripts; add a web UI only when an experiment needs one |
| Pilot | One workflow, about 20 scenarios, three model tiers, layers tested one at a time; see `ROADMAP.md` |
| Agent team | Three roles: researcher (public sources into Atlas facts), builder, and a skeptic that checks integrity and challenges results |
