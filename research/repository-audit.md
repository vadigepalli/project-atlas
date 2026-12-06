# Repository and provenance audit

Audited December 6, 2026, before application implementation.

## Observed baseline

- Repository: https://github.com/vadigepalli/project-atlas
- Default branch: `main`; inspected commit `9465d8ddc0b96cfb71da238522b0bb2397d1c34d`.
- Local review branch: `codex/thesis-validation-2026-12-06`.
- Seven tracked baseline files: README, CLAUDE, ROADMAP, DECISIONS, approved company profile, private genesis archive, and a private research placeholder.
- No application code, package manifests, test suite, simulator, stored model executions or original experimental results.
- `PROJECT_CONTEXT.md`, `AGENTS.md` and `STATUS.md` were absent at baseline. The December 4 handoff was found outside the repository and read before review.
- The approved company profile and original private archive are preserved unchanged by this review. Baseline hashes are recorded in `review-input-manifest.json`.

The original README described intended deterministic behavior in the present tense. That wording did not establish an implemented system. The current README distinguishes intended design from observed state.

## Existing exposure requiring an owner decision

The repository's GitHub visibility was observed as **public** using the repository metadata command (`isPrivate: false`). The architecture reviewer independently accessed its public page. The baseline tracks `private/PROJECT_GENESIS.md`, although the original instructions say nothing in `private/` is to be released. The archive includes personal project-history context; this audit deliberately does not repeat its details.

A directory name is not an access restriction. Adding an ignore rule or deleting a file in a later commit would not retract existing history. GitHub documents [tracking versus ignore rules](https://docs.github.com/en/get-started/git-basics/ignoring-files) and [the limitations and consequences of sensitive-data removal](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository).

**No visibility change, history rewrite, deletion, push, publication or merge was performed.** Those actions require an owner-reviewed remediation choice. Before any further public release, decide how to separate private history from a clean release source and whether existing exposure needs additional remediation. Restricting access can limit future availability but cannot establish that no copies exist. A clean export can prevent new disclosure but does not resolve the historical exposure by itself. Record the decision and remaining limits rather than marking privacy “passed” after a superficial file change.

## Instruction reconciliation

| Conflict | Resolution in this review |
| --- | --- |
| November private pilot vs December open initiative | Open contribution is the current direction; explicit publication approval remains required. Existing public visibility is separately audited. |
| November applied/non-academic rule vs requested rigorous research | Applied focus retained; current task explicitly authorizes source-backed research and independent criticism. |
| No real reference names outside `private/` vs required source links | Narrow attribution exception for public-source research in `research/`; fictional company identities and personal/employer boundary remain intact. |
| November four context levels vs December three configurations | Both retained as historical proposals; recommended protocol is pending owner decision. |
| November ~10h/week vs current availability | Owner confirmed more dedicated time; no hours or staffing invented. |
| Handoff parallel building vs December 6 review hold | Review and owner review must precede application implementation. |
| Several proposed stacks and licenses | None selected or installed. Architecture recommendations await owner approval. |

`AGENTS.md` is the current shared operational guide. `CLAUDE.md` retains its original text under a dated amendment. `ROADMAP.md` and `DECISIONS.md` retain historical plans and distinguish proposals from approved direction. `PROJECT_CONTEXT.md` is a reconciled handoff, not a private transcript dump.

## Review limitations

This is an audit of the inspected checkout and publicly observable metadata, not a complete security audit of every historical object, external copy, connected account or source right. No credential inventory or unrelated personal-data search was performed. The private archive was not distributed in the review packet. Source-access limits are recorded in each reviewer report. No external practitioner interview or independently executed Atlas experiment occurred during this task.
