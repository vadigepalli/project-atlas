# Roadmap to 18 December 2026

**Last updated: 2026-12-04.** Target: share a first release of the playbook and Atlas Lab with the owner's group on Friday 18 December. Public release only on the owner's instruction.

The date is fixed; scope is what moves. Results are never adjusted to fit it.

## Where things stand

| Item | File | Status |
| --- | --- | --- |
| Working rules | `CLAUDE.md` | Merged with the new brief |
| Company profile | `atlas/company-profile.md` | v0.1 approved |
| Opportunity map | `atlas/opportunity-map.md` | Draft; source of the workflow and the downtime price |
| Enterprise specification | `atlas/enterprise-spec.md` | Draft v0.2, **needs owner review** |
| Experiment protocol | `experiments/protocol.md` | Draft v0.1, **needs owner review** |
| Manuscript architecture | `manuscript/outline.md` | Draft v0.1, **needs owner review** |
| Claim ledger | `research/claim-ledger.csv` | 23 rows; 3 abstracts read, 13 confirmed to exist, 6 leads, 0 read in full |
| Code, data, app, chapters, toolkit | none | Not started |
| Experimental results | none | None exist |

## Workstreams and gates

| Dates | Research and writing | Atlas and experiment | Lab (app) | Exit gate |
| --- | --- | --- | --- | --- |
| Dec 4–6 | Verify sources for Parts I and III; fix outline | Owner approves spec and protocol; stack chosen; data generator, integrity checks | none | Spec and protocol approved; dataset generates from a seed and passes checks |
| Dec 7–10 | Draft III and II; start IV | Scenario generator, solver, scorer, rule-based baseline; three configurations; Stage 0 exit test | Static enterprise explorer from the dataset | The no-AI baseline solves all 20 scenarios in A, B and C |
| Dec 11–13 | Draft V; write VI method section | Agent loop; 10-run cost test; Stage 1 (180 runs); failure review | Trace replay view | Stage 1 complete and reviewed, or a stated decision to ship protocol only |
| Dec 14–16 | Write VI results; I, VII, executive perspective; references | Stage 2 if budget and time allow | Harness inspector; links to playbook | Full draft; app candidate |
| Dec 17 | Fact-check every claim against the ledger; fresh-reader pass | Reproduce from a clean checkout | Fresh-user test | No unsupported claim; reproduction works |
| Dec 18 | Share with the group | | | |

## Cut-lines (decided now, so they are not argued on the 16th)

Kept in this order; cut from the bottom:

1. Stage 0: the company without AI, with computed answers.
2. Stage 1: 180 agent runs, reviewed.
3. Manuscript Parts VI, III, II.
4. Trace replay in the lab.
5. Manuscript Parts IV, V.
6. Enterprise explorer and harness inspector.
7. Field guide templates (VII), Part I, executive perspective.
8. Stage 2 (model tiers), Stage 3 (single layers), economics simulator, anything called "compiler".

**Smaller honest release**, if needed: about 25 pages (II, III, VI, references), a command-line reproduction and a simple replay page, with the rest listed as forthcoming.

## Gaps

- No code exists. Everything in the experiment column is new.
- No source has been read in full. Thirteen are confirmed to exist; that supports mentioning them, not stating their findings.
- Industry terms and typical figures in the spec are unvalidated against public sources.
- The spec's time and threshold values are assumptions that shape the result.
- No model access or budget is set up for runs.
- No decision on stack, licence, voice ("I" or "we") or whether the repository becomes public.

## Dependencies

- Owner review is on the critical path three times: the spec and protocol (by Dec 6), the Stage 1 go-ahead with a budget (about Dec 11), and the draft (Dec 16–17). The working rules also require the owner to be able to explain each piece, which takes their time, not the agents'.
- Parts II to VI of the manuscript depend on the spec; Part VI depends on Stage 1.
- The lab depends on the dataset and stored runs; it has nothing honest to show before them.

## Risks

| Risk | Likelihood | Response |
| --- | --- | --- |
| Fifty designed pages plus an app plus an experiment in 14 days is more than fits | High | Cut-lines above; smaller honest release |
| The result is built in by the author's design of A, B and C | Medium | Fair-baseline rule, computed answers, pre-registration, sensitivity analysis, stated plainly |
| The rule-based baseline beats every agent | Medium | Report it; it is a finding about where agents are needed |
| No difference between configurations | Medium | Report it; examine whether the scenarios were too easy |
| Simulator bugs discovered after runs | Medium | Stage 0 exit test; rerun rule in the protocol |
| Unverified citations slip into the text | Medium | Ledger status gates what may be written; Dec 17 check |
| Run costs exceed what the owner wants to spend | Low to medium | 10-run cost test before committing |
| Release conflicts with employment or the earlier book's ownership | Unknown | Owner to confirm before anything is public; not an agent decision |

## Decisions needed from the owner

1. Approve or amend `atlas/enterprise-spec.md` (thresholds, time values, no blocking in the main comparison).
2. Approve or amend `experiments/protocol.md` (hypotheses, 180-run Stage 1).
3. Stack: one language for simulation and app (TypeScript), or Python for the simulation with a thin static web page for replay. Recommendation in `DECISIONS.md`.
4. Model access: a key through the credential form, a pinned model, a spending cap.
5. Voice and byline: solo or group.
6. Licence and whether and when the repository goes public.

## Release checklist

- [ ] Playbook PDF, edited; page count follows substance
- [ ] Atlas Lab runs locally with no key (replay); public hosting only if authorised
- [ ] Synthetic company consistent and labelled fictional throughout
- [ ] Emergency procurement executable end to end with exceptions
- [ ] Three configurations with documented differences and identical facts
- [ ] One genuine, reproducible comparison with traces and limits, or a plain statement that it has not been run
- [ ] Repository: code, data, tests, reproduction steps, licence approved by the owner
- [ ] Toolkit templates
- [ ] Playbook and lab cross-linked; dataset and protocol versions match
- [ ] No unsupported claim, invented figure, secret, or content from `private/`
