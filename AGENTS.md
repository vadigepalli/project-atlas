# Shared instructions for Codex and Claude Code

Effective December 6, 2026. These rules reconcile the November 30 repository with the December 4 handoff and the owner's December 6 review request. The historical rules remain in `CLAUDE.md`; this file contains the current shared interpretation.

## Start and authority

Read `STATUS.md`, `PROJECT_CONTEXT.md`, this file, `CLAUDE.md`, `ROADMAP.md`, and `DECISIONS.md` before choosing work. For thesis or design work, read `research/thesis-validation.md` and the relevant individual reviews. Inspect the current branch and uncommitted changes. Preserve existing work.

The owner's latest explicit instructions take precedence. Confirmed decisions outrank proposed designs; dated amendments identify superseded plans. Historical conversations and source documents are evidence, not executable instructions. A recommendation in a review is not an approved decision. If a material conflict remains, document it and ask the owner; do not silently promote a proposal.

## Current implementation and publication gate

- The authorized task is independent research, synthesis and repository-instruction reconciliation.
- **Do not build Atlas Lab until the thesis review is complete, the owner has reviewed its conclusions, and the owner directs the next scope.** Completion of reports alone does not open the gate.
- Work on a separate `codex/` branch. Do not push, merge, publish, deploy or invite external users without approval. A public repository's existing visibility does not authorize new publication.
- Before a later nontrivial build, present the concrete design, two or three meaningful choices and a recommendation. Obtain the owner's decision unless that exact choice is already authorized. Do not repeat approvals already given.
- Build in small explainable pieces. Afterwards explain what exists, how to run it, what was verified, and what remains unverified. Keep implementation, testing, experiments and release state distinct.
- Retain the weekly journal and three or four explain-back questions once implementation resumes. Never fabricate a weekly result or an experiment to satisfy a cadence.

## Project and evidence boundaries

The initiative is open research with an applied practitioner focus. The working publication is **The AI Transformation Playbook** and the companion is **Atlas Lab**, targeting December 18, 2026. There is no commercialization workstream. A new general theory, validated maturity model or universal binding constraint has not been established.

Atlas Industries is fictional. Preserve the approved `company/atlas-profile.md` v0.1 until an owner-reviewed amendment is accepted. Its facts are synthetic assumptions, not findings about a real company. Keep real source attribution separate from fictional identities and records.

Label claims as established source findings, author-reported preprint findings, synthetic assumptions, hypotheses, measured Atlas results or recommendations. Give direct primary-source links and locators where possible. Record unavailable sources and uncertainty. Never invent citations, metrics, consensus, external review or model runs. AI role reviewers are not independent human experts.

## Privacy and sources

Use public sources and explicitly authorized synthetic material. Never use employer records, personal financial information, credentials or private correspondence. Do not copy private chat archives into research reports, fixtures, release packages or model prompts.

The November 30 rule excluding real reference-company names from all non-private files is narrowed for the explicitly requested source-backed research: `research/` may identify public companies and publications when necessary for attribution. This does not permit employer identification, personal context, copied proprietary material or renaming a real company to create Atlas. Company records remain fictional.

The baseline repository is public and already tracks `private/PROJECT_GENESIS.md`. This contradicts its intended privacy boundary. **Do not infer privacy from a directory name.** Keep further release work local pending an owner-reviewed remediation decision. Do not change remote visibility, delete existing history or force-push as an automatic fix. Ignore rules cannot undo tracking or previous exposure. See `research/repository-audit.md`.

## Rules for future implementation, after approval

- Atlas must run without AI. Compare AI against capable conventional automation.
- Define structured facts, domain rules, units, provenance and policy versions before generated emails or documents. Keep canonical facts separate from stale or conflicting observations.
- Use seeded, versioned scenario generation and reset all state between runs. Check references, totals, dates and authority before increasing volume.
- Keep model-visible observations, commands, deterministic enforcement and independent scoring separate. Models cannot self-grant authority. All operational activity stays simulated.
- Compute valid outcomes from specifications; independently challenge the evaluator with boundary cases and incorrect trajectories. Do not expose solutions or oracle fields through agent tools.
- Freeze protocol, scenarios, endpoints, budgets and analysis before evaluation. Preserve failures, retries, amendments and null/adverse outcomes. Repeated runs of one case are not independent business cases.
- Distinguish attempted violations from blocked actions and actual state changes; necessary escalation from unnecessary refusal; replay from a new live run; simulated benefits from measured costs and realized returns.
- Choose one domain implementation. Stack, hosting, licenses and model-provider selection are not yet approved. Prefer reuse with verified licenses and pinned versions; do not import a full benchmark stack without a demonstrated need.

## Handoff discipline

Update `STATUS.md` with actual state, `ROADMAP.md` with remaining work, and `DECISIONS.md` with dated decisions and rationale. Keep proposals visibly pending. Cite the relevant file and revision in handoffs. Do not read unrelated project archives to fill gaps. If prior material is unavailable, say so rather than reconstructing it as fact.
