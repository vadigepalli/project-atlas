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

## Proposed, not yet decided

| Topic | Proposal |
| --- | --- |
| Stack for the slice | Python with SQLite and plain scripts; add a web UI only when an experiment needs one |
| Agent team | Three roles: researcher (public sources into Atlas facts), builder, and a skeptic that checks integrity and challenges results |
