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
| 2026-12-04 | Scope widened the same day to two deliverables: a playbook of about 50 designed pages and Atlas Lab, an open-source companion; first release targeted 18 December 2026; no commercial agenda. The harness hypothesis and the three-configuration experiment remain the core | The owner's planning handoff (`private/PROJECT_CONTEXT.md`). This supersedes the "playbook framing dropped" entry above |
| 2026-12-04 | The handoff is stored in `private/`, not at the repository root | It names a real reference company; the privacy boundary applies |
| 2026-12-04 | The repository keeps the name `project-atlas`; a public release would be a clean export without `private/` | Renaming now breaks links for no benefit; the public name can be chosen at release |
| 2026-12-04 | `company/` renamed `atlas/`; one decision log (this file) serves as the architecture decision log | Fewer places to look |
| 2026-12-04 | Rigs renamed after winds (Atlas Zephyr to Atlas Squall) | Earlier draft names resembled real rig names |
| 2026-12-04 | A claim ledger gates what the manuscript may state; status levels in `research/README.md` | Planning notes contain unverified figures |

## Open conflicts between the planning documents (owner to resolve)

| Topic | Earlier thread | Newer handoff | Working assumption until decided |
| --- | --- | --- | --- |
| Authorship | Solo | "We", shared with a group | Write in a neutral voice; byline decided before layout |
| Length | 25 to 30 pages | About 50 designed pages | 50 as a target with the cut-lines in `ROADMAP.md` |
| Earlier book | Cite once, use none of its vocabulary | Mentioned as background | Keep the vocabulary rule |
| First reader | One named reviewer | The owner's group | Group on 18 December; earlier reviewer whenever the owner chooses |

## Proposed, not yet decided

| Topic | Proposal |
| --- | --- |
| Stack | Recommendation: TypeScript throughout (simulation, scorer, command line, and a small web app that reads the same data files), data as versioned JSON files. One language means the lab runs the real simulation code instead of a copy. Alternative: Python simulation plus a static replay page, quicker for analysis but two codebases |
| Experiment | `experiments/protocol.md`: Stage 0 without AI, Stage 1 of 180 runs, then model tiers, then single layers |
| Main comparison does not block wrong actions | Violations are recorded and scored; blocking is tested separately. See `atlas/enterprise-spec.md` section 9 |
| Spend thresholds, simulated time values, 2% tolerance | Draft values in `atlas/enterprise-spec.md` |
| Licences | MIT for code, CC BY 4.0 for text, after the owner's rights review |
| Agent team | Three roles: researcher (public sources into Atlas facts), builder, and a skeptic that checks integrity and challenges results |
