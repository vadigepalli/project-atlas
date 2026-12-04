# Alternative ways to test and deliver the thesis

**Verification note.** "Read" means I fetched the arXiv or conference abstract page, not the full paper. "Search summary only" means I saw only a search-result summary, so treat those as UNVERIFIED leads. No project or personal names were used in any search.

## Step 1: Ten ideas

1. **Degrade a real public procedure.** Take a published emergency-purchase procedure and delegation-of-authority schedule, then remove or reshape one organisational element at a time (authority table, exception clause, priority, version currency). The author no longer writes the company.
2. **Price legibility.** Record the authoring effort for each layer (hours, tokens, number of clarifying questions needed) and report outcome gain per unit of effort. A layer that costs more than it returns is a publishable negative.
3. **Opponent-built baseline.** A separate agent or invited sceptic, with no view of the scenarios, builds the strongest "traditional" configuration. The author builds only the machine-operable one.
4. **Form versus content.** Hold one real policy's content fixed and vary only its form: prose, table, decision tree, executable rule. This isolates "explicit" from "well formatted".
5. **Public-agency procurement manuals as corpus.** Several US state manuals publish thresholds and emergency rules that provide deterministic answer keys (search summary only, e.g. https://doa.wi.gov/ProcurementManual/Pages/PRO-102.aspx).
6. **Open-source governance as natural experiment.** A dataset of 710 projects' GOVERNANCE.md files with line-level history exists (search summary only: https://arxiv.org/abs/2304.00460). Replay real decisions against the governance text before and after a change.
7. **Decision-stability diagnostic.** The user supplies their own procedure. The tool reports where a fixed model's decisions flip when the document is mutated or paraphrased.
8. **Policy linter or compiler.** A static pass that flags clauses with no named decider, no threshold, unresolved conflicts or undefined escalation.
9. **Open scenario-pack format and leaderboard for organisations.** Others submit a configuration and it is scored on hidden seeded events.
10. **Forecast, then reveal.** Readers and invited executives predict the results before seeing them. Publish the gap between forecasts and measurements, including where the thesis lost.

## Step 2: The best three

### A. Legibility ablation on a real public procedure (ideas 1, 4, 5)

**What it is.** Start from one real, published procurement procedure. Its own thresholds and approval rules generate the answer key deterministically. Create single-element variants: authority schedule removed, exception moved to an appendix, a stale conflicting version added, priorities stripped, and the same content in prose versus table. Run about 20 seeded cases per variant with model and tools fixed.

**What it proves that the current plan cannot.**
- Per-layer effect sizes, one change at a time, instead of three bundled configurations.
- A result on material the author did not write, which reduces the baked-in-result risk.

**Product.** A public set of variants and cases that others can rerun against a new model.

**Build size.** 4–6 days.

**Riskiest assumptions.**
- A public manual is already the legible part of an organisation, so this tests explicitness and form, not tacit knowledge.
- The model may have memorised the public document. Mitigate by altering thresholds with a seed.

**Closest existing work.**
- LHAW (https://arxiv.org/abs/2602.10525, read). It removes information from task instructions along goals, constraints, inputs and context, and labels variants "outcome-critical, divergent, or benign" from agent trials. Difference: LHAW degrades the task brief. This degrades the organisational material around an unchanged task, classified by organisational layer. Its empirical labelling method is worth borrowing directly.
- SOP-Bench (https://arxiv.org/abs/2506.08119, read): 2,000+ tasks from expert-written SOPs across 12 domains. The abstract does not describe varying an SOP's form with content fixed.
- DRIP-R (https://arxiv.org/abs/2605.07699, read): frontier models "fundamentally disagree on identical policy-ambiguous scenarios" in retail returns. This supports using disagreement as a measure.
- A taxonomy paper (https://arxiv.org/abs/2611.03494, read) argues organisational difficulty is a distinct dimension and that under a quarter of prominent benchmarks claim any of it. From the abstract it appears conceptual, with no fixed-model experiment. That leaves the empirical gap open and gives the thesis a citable neighbour.

**Replace or augment.** It replaces the three-configuration comparison as the headline experiment. The fictional company stays as the event generator.

### B. Decision-stability map: mutation testing for a procedure (ideas 7, 8)

**What it is.** A locally run tool. The user supplies a procedure or policy. The tool then:
- generates decision cases from it;
- runs a fixed model on the original and on mutants (drop a clause, remove the named decider, blur a threshold, paraphrase);
- reports which clauses are load-bearing, where decisions flip between reruns or paraphrases, and what the agent had to guess.

There is no answer key for a stranger's document, so the measure is divergence, not correctness. This borrows metamorphic and mutation testing from software.

**What it proves that the current plan cannot.**
- The effect appears on documents the author has never seen.
- Every use is a small replication, and opt-in aggregate results become evidence.

**Product.** A command-line tool and local web page. A process owner runs it before giving an agent a workflow, and again after rewriting the document. That second run is the reason to return.

**Build size.** 5–7 days for a narrow version (one document type, five mutation operators).

**Riskiest assumptions.**
- Instability may not track real-world error. A consistently wrong agent looks stable.
- Users may not put internal documents through it. It must run locally with the user's own key and ship with public sample documents.

**Closest existing work.**
- A NeurIPS 2026 workshop poster (https://neurips.cc/virtual/2026/172920, read) defines rule, branch and rule-pair coverage, six mutation operators and a shadowed-rule check for structured agent prompts. It reports that 81% of mutant kills were invisible in the rendered prompt before repairs. Difference: it targets annotated developer prompts and test-suite adequacy, not business procedures or decision outcomes. The lesson to take is to mutate only text the model actually sees.
- Policy-to-Tests (https://arxiv.org/abs/2512.04408, read) converts policy prose into machine-readable rules and measures violation rates for HIPAA-derived safeguards, with code released. It is about compliance guardrails, not which organisational elements drive decisions.
- Static linters for coding-agent instruction files exist (search summary only: https://github.com/jamesmhall/ailint, https://github.com/agent-sh/agnix). They check files, not behaviour, and are not aimed at enterprise procedures.
- Mutation testing of agent configurations and workflows also exists (search summary only: https://arxiv.org/abs/2603.02601, https://arxiv.org/abs/2611.09895).

I found no tool doing behavioural mutation of enterprise procedures. That is absence in a short search, not proof.

**Replace or augment.** It replaces the replay lab as the main product. Replays become the tool's worked example.

### C. Forecast-then-reveal with an opponent-built baseline (ideas 3, 10, with the cost ledger from 2)

**What it is.** Three steps before any run is evaluated:
- freeze the protocol;
- have a separate agent, briefed only to win, build the traditional and digitally mature representations;
- collect numeric forecasts from a handful of practitioners and from page visitors.

Publish forecast against result, and include the authoring cost of each layer.

**What it proves that the current plan cannot.**
- The result was not what informed people already expected, or that it was, which is also informative.
- The baseline was not a strawman.

**Product.** A "guess first" page ahead of the results. It is a trust device, not a returning-use product.

**Build size.** 2–3 days.

**Riskiest assumption.** An AI-built opponent is still directed by the author. A human sceptic is stronger but needs the owner to recruit one.

**Closest existing work.**
- The Social Science Prediction Platform collects forecasts before results (search summary only: https://www.bitss.org/research/forecasting/, https://www.nber.org/papers/w34493).
- Adversarial collaboration in psychology has opposing camps co-design the protocol (search summary only: https://www.psychologicalscience.org/publications/ampps/adversarial-collaborations).
- I found neither applied to agent benchmarks (UNVERIFIED absence).

**Replace or augment.** Augments either plan.

## Step 3: Recommended combination

Build one mutation engine and use it twice.

1. **Experiment.** Use one real public emergency-procurement procedure with seeded, altered thresholds. Make about six single-element variants. Run 20 cases generated by the existing fictional event simulator. Keep the rule-based baseline. Lock forecasts before evaluation.
2. **Product.** Release the same engine as the decision-stability tool, so a reader can point it at their own procedure. The published experiment is its first worked example.
3. **Document.** Organise it around the per-layer results and the cost ledger, with the forecast gap as the opening.

Roughly 9–11 working days, so the two-week target is tight. If time runs short, cut variants before cases, and cut the web page before the command-line tool.

**Three things the owner should decide.**
- **Using a named public agency's document.** The privacy rule bars naming real reference companies outside `private/`. A public agency's published manual is arguably different, but it is the owner's call. The fallback is a synthetic procedure modelled on public ones, which gives up part of the "author didn't write it" benefit.
- **The claim narrows.** This tests explicit knowledge, authority and form. It does not test tacit knowledge or politics, and the document should say so.
- **The tool makes model calls.** Users bring their own key. A replay path with public samples needs none.