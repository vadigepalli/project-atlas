# Cross-examination of the seven reports

All seven were read in full. Fourteen web checks were run today (4 Dec 2026); arXiv checks are of abstract pages unless marked "HTML".

## 1. Contradictions

| Point | Side A | Side B | What settles it |
|---|---|---|---|
| TheAgentCompany best score | Prosecutor, analyst: "30%"; defender: 30.3% (Gemini 2.5 Pro) | Operator panel: "24%" in the original release | Both are in Table 1 (HTML): 24.0% is the original Claude 3.5 Sonnet run, 30.3% the current top. Cite version and model. |
| TheAgentCompany venue | Prosecutor: "peer-reviewed (NeurIPS 2025 poster listing)" | Defender: NeurIPS entry "not confirmed" | arXiv v3 comment says only "Preprint". Needs the proceedings page. |
| Harness-Bench size | Prior-art, analyst: 106 tasks, 5,194 trajectories | Defender: 300 tasks, 20,454 combinations | Both are real: the abstract (v2) says 106 / 5,194 and the HTML body says 300 / 20,454, one run each. Unresolved; do not cite a count. |
| Customer-support study | Prosecutor: 14% | Defender: 15%, 5,172 agents (journal version) | NBER abstract says 5,179 and 14%. It is a version difference. The two also read it in opposite directions (against vs for the thesis). |
| "GenAI Divide" sample | Analyst (mirror copy): 52 organisations, 153 survey responses | Operator panel (via press): 150 interviews, 350 responses | One search supports the analyst's figures; I did not open the PDF. |
| BCG "70% people and process" | Prosecutor cites it as evidence | Analyst: "a model label, not a measured finding" | Reading the BCG method section. |
| First product | Scout: harness plus scenario format first; bring-your-own-policy is "a later release" with "the highest validity risk" | Inventor: the bring-your-own-procedure stability tool "replaces the replay lab as the main product", 5–7 days | Whether a divergence score can be validated without an answer key; neither tested this. |
| Does the tool gap exist? | Scout: "no maintained, licensed tool"; the policy-to-tests repo has "no licence file" | Inventor: the same work has "code released", plus linters, agent-config mutation testing and a workshop poster | Opening the repos the inventor saw only as snippets. |
| Has the organisation been varied before? | Defender: "No source I found" | Others list single-layer manipulations at fixed model: +9.4 points for role specification (analyst), 93.0% vs 68.8% for policy visibility (prior-art), +14–35 points for human plans (scout), strategic guidance (prior-art) | Agreeing a definition of "organisational variable"; only the multi-layer bundle looks unclaimed. |

## 2. Unsupported load-bearing claims

Ten that matter most:

1. **"No study varies the organisation with model and harness fixed."** Absence from 7–8 searches per report; neither defender nor prior-art read the last ~60% of CoworkerBench.
2. **CoworkerBench 92.8 / 69.7 / 61.3% and the reasoning-effort result.** Defender read the abstract plus ~41% of the text.
3. **McKinsey workflow-redesign gap (~3x; 37–39% profit attribution).** Snippet only; the page returned 503 for all three reports that use it.
4. **Harness variance 7.80x model variance.** Defender read the full text.
5. **τ²-bench workflow-policy ablation.** Snippet only; prior-art says neither the abstract nor the README confirms it.
6. **+9.4 points from role specification.** Analyst: "one figure from the taxonomy paper's body".
7. **"70% of reengineering efforts fail".** A consultancy page attributing it to Hammer; not measured.
8. **Stanford 51 deployments (77% non-technical; 71% vs 30%).** "Not reopened"; taken from earlier notes.
9. **Expert-system and RPA failure histories.** Marked UNVERIFIED by the prosecutor, yet they carry objection 4.
10. **Thoughtworks owns "organizational harness".** Prior-art read it in full.

Five checked, plus extras:

- **CoworkerBench — confirmed (abstract).** All figures match: 92.8 / 69.7 / 61.3%, 30% vs 10%, r = 0.87 vs 0.30. Also in the abstract and unreported: best model solves 84.0% of tasks at least once but 50.0% every time. https://arxiv.org/abs/2611.36650
- **Thoughtworks — confirmed.** 10 Jul 2026; "That missing layer is what we call the 'organizational harness'", defined as "the governance layer"; two client anecdotes, no controls. https://www.thoughtworks.com/insights/articles/operating-system-enterprise-ai
- **7.80x — confirmed (HTML).** 3 models × 3 harnesses, 100 tasks, 2 runs per cell; 18.48 vs 2.37 pp²; 6 of 9 reversals; authors disclaim universality. Technical harness and coding only. https://arxiv.org/html/2605.23950
- **Harness-Bench — partly.** Counts conflict inside the source, as in section 1. https://arxiv.org/abs/2605.27922 and https://arxiv.org/html/2605.27922
- **TheAgentCompany — confirmed, with the correction in section 1.** https://arxiv.org/html/2412.14161
- **+9.4 points — not confirmed.** The abstract has no such figure; I did not open the body. https://arxiv.org/abs/2503.13657
- **ORGWorld — a finding no report mentions.** The abstract says the top model solves 69.6% of workdays, the second 55.4%, and 13 of 18 models stay below 20%. With the organisation held fixed, model choice moves the result enormously. That supports the prosecutor's objections 3 and 5 and sits badly with the defender's use of this paper. https://arxiv.org/abs/2612.04464
- **MiniCorp "guided firm did better on gross profit" — not in the abstract.** It says only that guided agents kept exploring advertising. https://arxiv.org/abs/2610.05912
- **Confirmed at abstract level:** tau-bench (<50%, pass^8 <25%), HANDBOOK.md (65 tasks, 36.2%), the taxonomy paper's "fewer than one quarter".

## 3. Unanswered objections

1. **Circularity (prosecutor 1).** "An agent that can query the rule that generates the answer key will score higher."
   - The inventor's remedy moves it. In the public-procedure design the document's own thresholds generate the key, and the variants remove or bury those thresholds.
   - The author still seeds the altered thresholds, picks the mutations and generates events from the fictional simulator.
   - The inventor concedes the opponent-built baseline "is still directed by the author".
   - Only the prosecutor's stale, wrong or silent rule cases would let the explicit configuration lose, and no redesign adopts them.

2. **Formalisation is the hard part, and fiction makes it free (prosecutor 4; the CFO persona's "what does it cost").**
   - The inventor's cost ledger measures hours and tokens to write a document. It does not measure eliciting, agreeing and maintaining contested rules.
   - The panel's "illustrative" transition price would be an invented number.
   - Using a public manual worsens it; the inventor admits it "is already the legible part of an organisation".

3. **The blockers operators name first are outside the five layers (operator panel).** "The five layers contain no data or integration layer and no adoption layer"; "If the fictional company has no messy data, it is not my company."
   - No report answers this, and no redesign adds data mess as a factor.

The defender's reply to the "context engineering" charge (a decision "nobody allocated") is verbal only. In every proposed design, "never decided" is implemented as text withheld, which is indistinguishable from a retrieval failure.

## 4. Blind spots

- **Statistical power.** About 20 cases per variant gives roughly ±20 points on a proportion, and the cited benchmarks show large run-to-run inconsistency. Nobody computed whether six variants at that size can detect anything.
- **Decision-stability as a measure.**
  - The inventor notes "a consistently wrong agent looks stable".
  - Nobody separated flips caused by the mutation from ordinary sampling noise.
  - Nobody asked whether a model-written paraphrase preserves meaning, or how divergence would be validated against correctness.
- **No human control.** If people also decide better with explicit authority rules, the result is about documentation, not about AI agents.
- **Dollar scores rest on author-chosen cost parameters.** Only the CFO persona gestures at sensitivity; no design includes it.
- **Legal position.**
  - US state manuals are not automatically public domain.
  - Publishing altered thresholds under a named agency's document risks misattribution.
  - Model providers' terms on publishing benchmark outputs went unexamined.
  - The inventor raised only the project's own naming rule.
- **Maintenance.** The scout says visible upkeep drives reuse, but nobody asked whether a single non-coding owner can sustain a package, a scenario format and model-version drift, or what happens to replays when a model is retired.
- **Time.** The inventor's 9–11 days is already "tight". The prosecutor's additions (three model tiers, a blind author, an information-equalised control, decay modelling), the scout's harness and the panel's portable lab are unpriced and never summed. No estimate has a stated basis.
- **Scoop risk.** The two closest benchmarks are under ten days old, and one group authored both CoworkerBench and the taxonomy paper.
- **Construct validity.** Nobody asked whether the three configurations correspond to real organisational states.
- **The operator panel is role-play.** It is not evidence of what operators think.
- **Search independence.** All searches ran the same day with the same tooling, in English only.

## 5. Convergences

Worth trusting (different evidence or reasoning):

- **The three-configuration comparison is a bundle and needs per-layer decomposition.** Prosecutor, defender, inventor and the head-of-AI persona.
- **More structure is not uniformly better, and better models retire structure.** Prosecutor (practitioner writing), defender (a 432-run study), analyst (six cases in the local dataset, which is independent evidence).
- **A fictional result will not serve as evidence of real-world value.** Prosecutor, analyst, operator panel.
- **The replay site is a one-visit product.** Scout (repository patterns), inventor, operator panel; the reasoning overlaps.
- **Single-layer effects exist but the multi-layer, fixed-model design was not found.** Five reports. Trust it as "not found in short searches"; none read the closest paper to the end.

Not independent:

- **McKinsey.** Three reports, one page nobody opened.
- **"GenAI Divide".** Three reports, two via the same press article.
- **CoworkerBench and the taxonomy paper.** Counted as separate support by four reports, but they share two authors and a vendor affiliation.
- **The two technical-harness preprints.** Reused by defender, prior-art and analyst; both run one repeat per cell.
- **Consultancy surveys.** They agree with each other, but all are self-reported by firms selling transformation, as the analyst notes.
- **TheAgentCompany.** Appears in five reports; one data point.