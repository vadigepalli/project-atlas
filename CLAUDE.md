# Working rules for agents

## Start here

Read these before making research, architecture or implementation decisions:

1. `ROADMAP.md` (the plan, its status and the cut-lines) and `DECISIONS.md` (what has been decided and what is still open).
2. `private/PROJECT_CONTEXT.md` (the planning handoff for the playbook and the lab). It is a historical baseline: do not edit it; record later decisions in `DECISIONS.md`.
3. `private/enterprise-ai-thesis/CONTEXT.md` and `updates.md` (prior art, the evidence dataset, standing constraints).

## What is being built

Two deliverables that reinforce each other, with a first release targeted for **18 December 2026**:

- **The AI Transformation Playbook**: a practical, research-grounded manuscript of about 50 designed pages.
- **Atlas Lab**: an open-source interactive companion in which the same fictional company, Atlas Industries, is run in three operating configurations against identical business events.

There is no commercial agenda. Do not add pricing, lead generation, fundraising material or a set of unrelated AI tools.

The central hypothesis is that organisational architecture affects how well AI executes, independently of model capability. It is a hypothesis. Experiments must be designed so that they can contradict it, and a result that contradicts it gets published.

## Who is driving

The owner directs the work and does not write the code. They must be able to explain every part of the project to someone else. So:

1. **Before building anything non-trivial**, give a short design brief in chat: what will be built, the two or three real choices in it, a recommendation, and what the owner needs to decide. Wait for the decision.
2. **Build in small pieces** that can each be explained in a few minutes.
3. **After building**, give a walkthrough in plain language: what exists now, how the pieces connect, how to run it, what was verified and what was not. Use analogies for new concepts.
4. **Close each working session** by updating the status in `ROADMAP.md`, and add a short note in `journal/` when something was learned (question, what was built, result, what was surprising).

The owner wants to be challenged. Push back on weak reasoning before agreeing. Do not build ahead of the roadmap or add scope that was not asked for.

The owner controls public release, licensing, repository visibility, external deployment and spending. Nothing is published, deployed or paid for without an explicit instruction.

## Evidence rules

- Never invent study findings, citations, ROI figures, test results or implementation status.
- Every external claim used in the manuscript has a row in `research/claim-ledger.csv` with its verification status. Only claims checked against the primary source may be stated as fact. Literature leads in the context documents are unverified until the ledger says otherwise.
- Keep three kinds of numbers visibly apart: synthetic assumptions about Atlas, measurements from the simulation, and real-world evidence.
- Never fabricate or tune an experimental result to meet the date. Reduce scope before reducing validity. If live testing is incomplete, say so and ship the protocol, a smaller verified experiment, or a labelled replay.
- When something is easy only because Atlas is fictional, say so.

## Experiment rules

- Keep four things separate in design and in reporting: the model, the technical harness (tools, memory, context handling), the organisational harness (knowledge, process, authority, judgment, intent) and the business outcome.
- Distinguish access (what a system can technically do) from authority (what a role is permitted to decide) and accountability (who answers for it).
- Business facts, events, hard rules and scoring are identical across configurations. Only the organisational representation changes.
- The digitally mature configuration is the fair baseline. The traditional configuration must not be a strawman.
- Correct outcomes are computed by the simulation rules. Answer keys never appear in the agent's context.
- Hypotheses, scenarios, prompts, model identifiers and metrics are written down in `experiments/` before any run is evaluated.
- Each harness layer is tested separately before a claim is made about it. A comparison that changes several things at once is described as a bundle.
- Do not hardcode a win for any configuration. Escalation can be the correct outcome. A rule-based baseline is included and may beat the agents.
- Log tool calls, evidence used, decisions, policy checks and a concise rationale. Do not log or display private model reasoning.
- Safety-critical scenarios stay simulated. AI is never the operational authority in them, and nothing in this project triggers a real financial, procurement or industrial action.

## Building rules

- Atlas must work with all AI removed. AI is added on top and measured against that baseline.
- Use deterministic code for business invariants, permissions, arithmetic, state transitions and evaluation. Use models for interpretation and bounded judgment.
- Structured facts and business rules come first. Emails, documents and meeting notes are generated from those facts, never invented freely by a model.
- Generation is deterministic and reproducible from a seed.
- Keep canonical facts separate from deliberately messy records (stale documents, duplicates, conflicting versions).
- Check integrity (references, totals, dates, approval authority) before adding volume. Consistency beats size.
- Prefer the simplest maintainable architecture. No paid infrastructure unless it is needed and approved.
- No secrets in the repository. Provide `.env.example` and a replay path that needs no API key.
- Record every significant choice in `DECISIONS.md`; keep `ROADMAP.md` current.

## Writing rules

- The reader is the enterprise AI leader. Write as an operator: plain, specific, reasoned. Explain why each choice was made.
- No promotional claims, no generic AI jargon, no invented percentages, no overstated novelty. Give counterarguments and limits.
- Illustrative numbers are labelled as illustrative every time they appear.
- Do not pad to reach a page count.
- Do not use the frameworks or vocabulary of the owner's earlier co-authored book; the terms to avoid are listed in section 2 of `private/enterprise-ai-thesis/CONTEXT.md`. The playbook is not a sequel to it.

## The privacy boundary

- Atlas is entirely fictional: every person, rig, customer, supplier, contract and transaction. Label it as fictional wherever it is presented.
- `private/` holds the project history and research on real companies used as reference. Nothing in `private/` is ever released. A public release is a clean export that excludes it.
- **Outside `private/`, never name a real reference company, the owner's employer, or anything personal about the owner.** Atlas files describe Atlas only.
- Use only public or synthetic information. Never use employer information of any kind.
- In web searches and briefs to other agents, never include the owner's name, employer, earlier book or this project's name.

## History

`private/PROJECT_GENESIS.md` is the original planning conversation, and `private/enterprise-ai-thesis/` is the second planning thread. They are records, not specifications: where they conflict with `ROADMAP.md` or `DECISIONS.md`, those win. `PROJECT_GENESIS.md` is large; search it instead of reading it whole.
