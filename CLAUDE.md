# Working rules for agents

## Who is driving

The owner directs the work and does not write the code. They must be able to explain every part of the project to someone else. So:

1. **Before building anything non-trivial**, give a short design brief in chat: what will be built, the two or three real choices in it, a recommendation, and what the owner needs to decide. Wait for the decision.
2. **Build in small pieces** that can each be explained in a few minutes.
3. **After building**, give a walkthrough in plain language: what exists now, how the pieces connect, how to run it, what was verified and what was not. Use analogies for new concepts.
4. **End each week** with a short journal note in `journal/` (question, what was built, result, what was surprising) and three or four explain-back questions about the trade-offs.

Do not build ahead of the roadmap or add scope that was not asked for.

## What Atlas is

- Atlas is entirely fictional: every person, rig, customer, supplier, contract and transaction.
- Atlas must work with all AI removed. AI is added on top and measured against that baseline.
- This is applied work, not academic research. Prefer a working result with a number over a survey.

## The current direction

The project now serves one standalone long-form piece: **the enterprise is the agent's harness**. Its question is what makes one enterprise structurally better than another at turning AI into economic value. Atlas is the experimental environment for it: the same company in three operating models (traditional, digitally mature, machine-operable), given identical business events, measured with the same models.

- The full working context, prior art, evidence dataset and standing constraints are in `private/enterprise-ai-thesis/`. Read `CONTEXT.md` there first, then `updates.md`.
- The experiment is the centre of the piece. Organisational architecture is the variable; the company, its events and the model are held fixed.
- Guard against a baked-in result: the digitally mature variant is the fair baseline, each harness layer is tested separately, correct answers are computed by rule, and hypotheses are written down before any run.
- The piece is solo and is not a sequel to the author's earlier book. Do not use that book's frameworks or vocabulary; the terms to avoid are listed in section 2 of `private/enterprise-ai-thesis/CONTEXT.md`.
- The reader is the enterprise AI leader. Explain the reasoning behind each choice, and when something is easy only because Atlas is fictional, say so.
- The owner wants to be challenged. Push back on weak reasoning before agreeing.
- In web searches and briefs to other agents, never include the author's name, employer, book or this project's name.
- Nothing is posted until the owner says so. The first reader is a named reviewer, for reaction.

## The privacy boundary

- `private/` holds the project history and research on real companies used as reference. Nothing in `private/` is ever released.
- **Outside `private/`, never name a real reference company, the owner's employer, or anything personal about the owner.** Atlas files describe Atlas only.
- Use only public sources. Never use employer information of any kind.
- No public deployment, posting or external users until the owner says so.

## Building rules

- Structured facts and business rules come first. Emails, documents and meeting notes are generated from those facts, never invented freely by a model.
- Generation is deterministic and reproducible from a seed.
- Correct answers for experiments are computed by the simulation rules, not written by hand next to the context being tested.
- Keep canonical facts separate from deliberately messy records (stale documents, duplicates, conflicting versions).
- Check integrity (references, totals, dates, approval authority) before adding volume. Consistency beats size.
- Record every significant choice in `DECISIONS.md`; keep `ROADMAP.md` current.
- Safety-critical scenarios stay simulated; AI is never the operational authority in them.

## History

`private/PROJECT_GENESIS.md` is the original planning conversation. It is a record, not a spec: where it conflicts with `ROADMAP.md` or `DECISIONS.md`, those win. It is large; search it rather than reading it whole.
