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

## The public lens

Everything here is also raw material for published writing (Substack, LinkedIn, X) from 2027. The through-line is a **playbook for running an AI transformation, shown on one fictional company**: here is the company, its people and its problems, and here is how AI would be applied to it step by step.

- Two kinds of output feed the writing: **playbook steps** (how to choose where AI goes, size it, win over leadership, measure it) and **builds** (one use case or tool at a time, with a result).
- The reader is both the leader deciding where to invest and the builder doing the work. Explain the reasoning behind each choice, not just the choice.
- Keep Atlas as realistic as a real company of its kind. When something is easy only because Atlas is fictional (clean data, invented numbers, no politics), say so and note what would be harder in reality.
- The owner wants to be challenged. Push back on weak reasoning before agreeing.
- Capture what was learned and what was surprising as the work happens; those notes become the articles.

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
