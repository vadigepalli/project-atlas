# Quantitative support for the organisational-architecture thesis

Overall: support is **thin**. The local dataset cannot test the thesis at all, and the public evidence is consistent with it but almost entirely self-reported and correlational.

## A. The coded dataset

### What is in the files (all counts re-derived by code)

- **Size:** `all_cases_v2.json` holds 73 initiatives from 48 companies, with 340 coded parts. `components_v2.csv` has the same 340 rows, with no duplicates, and the three group files sum to the same totals.
- **Groups:** 21 incumbents (81 parts), 21 digital or AI-native (112), 31 frontier labs (147). Four companies supply 26 of the 73 initiatives.
- **Window:** 65 initiatives (20 / 19 / 26) were announced in 2023–24, carrying 294 parts.
- **Case fields:** status, change type, change driver, confidence, free-text `reported_results`, sources.
- **Part fields:** layer (8 values), fate, fate date, stated reason, evidence URL.
- **Missing values:**
  - Fate is unknown for 84 of 340 parts (79 of 294 in-window).
  - Fate date is blank for 122 parts and stated reason for 150.
  - `reported_results` is empty for 18 of 73 cases.
  - `lifespan_months` is filled for 9 cases.
  - `announced` is free text in about 27 cases.
- **Sources:** of 379 source entries, 317 were fetched and read, 43 failed to fetch, and 19 are search-result only. Case confidence is high for 27, medium for 36 and low for 10.

**The dataset has no outcome variable and no measure of organisational explicitness.** What it codes is whether a part was kept or replaced, which is not the same as value.

### Findings

1. **Replacement differs by group, but disclosure explains much of it.** Among in-window parts with a known fate, 14% were replaced or removed at incumbents (6 of 44), 36% at digital natives (25 of 70) and 42% at labs (42 of 101). However, fate is unknown for 44% of incumbent parts (34 of 78) against 14% of lab parts (16 of 117).

2. **By layer, the "org" layer is the least stable, not the most.** This is driven by what was coded into it.

| Layer (in-window, known fate) | Parts | Replaced or removed |
|---|---|---|
| Data and context access | 18 | 11% |
| Tool and system integration | 43 | 23% |
| Governance and controls | 11 | 27% |
| Scaffolding and orchestration | 51 | 29% |
| Evals and testing | 9 | 33% |
| Vendor product | 42 | 43% |
| Custom or fine-tuned model | 18 | 50% |
| Process or org redesign | 23 | 57% |

   The process layer's 35 parts are mostly pricing tiers, product names, acquisitions and staffing decisions. Very few are decision rights or process explicitness.

3. **Coding a process or org part shows no association with status.** Of the 30 cases with a process part, 13 are "scaled" (43%); of the 43 without, 19 are (44%).

4. **Outcome evidence is almost all self-report.** This is my own single-pass reading of the 73 `reported_results` texts, so treat it as rough.

| Outcome evidence | Incumbents | Digital | Labs | Total |
|---|---|---|---|---|
| Independent measurement | 3 | 1 | 0 | 4 |
| Company-claimed outcome metric | 8 | 6 | 6 | 20 |
| Usage, reach or revenue only | 9 | 9 | 10 | 28 |
| Nothing | 1 | 5 | 15 | 21 |

5. **Model improvement is a recorded driver, which cuts against a strong reading of the thesis.** Six cases (four in-window) have `change_driver = model_improvement`. They include a legal product rebuilt because guided-workflow routing was superseded, and a lab deleting most of its own prompt scaffolding. Better models do retire structure.

### Quality verdict

- **Selection:** the sample is hand-picked from publicised initiatives. Quiet failures are absent and incumbents do not publish deprecations.
- **Coding:** one coder, one pass, no inter-rater check. Parts are nested in initiatives, so the 294 are not independent observations and significance tests on them would be invalid.
- **Variables:** there is no denominator, no outcome variable and no organisational variable.
- **Verdict:** it cannot support a causal or correlational claim about the thesis.

### The honest paragraph

"In a hand-picked set of 65 publicly reported AI initiatives announced in 2023–24, coded once by one author into 294 parts, 73 of the 215 parts with a known fate had been replaced or removed by late 2026. Replacement was most often recorded for vendor products and custom models, and least often for data access and system integration. Only four of the 73 initiatives in the wider file have an independently measured outcome. The set describes what is publicly visible to change; it does not measure value, is not a sample of enterprises, and cannot show that organisational design causes better results."

### Exhibits

1. **Evidence ladder:** the outcome-evidence table above, by group. It is the most honest exhibit and makes the measurement gap the point.
2. **Fate by layer:** a horizontal stacked bar per layer (kept or extended / replaced or removed / unknown) with the unknown share shown and n on each bar. Label it "descriptive, hand-picked", and either drop or rename the process layer.

### Mismatches with the documentation

- **`data_audit.md` is not an audit of this dataset.** It is a public-source inventory for an earlier idea. The dataset's stated counts are in `CONTEXT.md` section 5.
- **`CONTEXT.md` figures reproduce only for the in-window subset.** The 294 parts, 142 / 73 / 79 split, group table, layer table and 15-month median all match for the 65 in-window initiatives. But the text reads as "73 initiatives, 294 parts", and the 73 initiatives actually carry 340 parts.
- **The "why parts were replaced" tally (33 / 13 / 12 / 7 / 7 / 1) is not a field in any file**, so I could not re-derive it.
- **Search-only incumbent cases:** `CONTEXT.md` says three; I find four with no fetched source.
- **The layer table omits the process layer.** The omission is disclosed, but that layer has the highest replacement rate.
- **"No case of scaffolding retired because of a better model"** sits awkwardly beside the six model-improvement cases.
- **The `layers` field disagrees with the part layers in 5 cases.**

## B. Public evidence

| Source | Sample and method | Figure | What I read | Weakness |
|---|---|---|---|---|
| BCG, "The Widening AI Value Gap" (2025), [PDF](https://media-publications.bcg.com/The-Widening-AI-Value-Gap-October-2025.pdf) | 1,250 senior executives, 68 countries; 41-capability maturity score | 5% "future-built", 35% scaling, 60% little or no value; 1.7x revenue growth and 3.6x three-year shareholder return versus laggards | PDF, including methodology | Self-reported; the maturity score includes outcomes, so it is partly circular; BCG states "perception bias" and that some numbers are expected, not realised; consultancy interest |
| McKinsey, State of AI 2025 and 2026, [2025 page](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai-2025) | Global executive survey; sample size not obtained | 39% attribute any profit impact to AI (37% in 2026); about 6% "high performers", nearly 3x as likely to have redesigned workflows | **UNVERIFIED**: site returned 503; search summaries only | Self-attributed profit share; cross-sectional; consultancy interest |
| Humlum and Vestergaard (2025), [working paper](https://bfi.uchicago.edu/wp-content/uploads/2025/04/BFI_WP_2025-56-3.pdf) | About 25,000 Danish workers at 7,000 workplaces, two survey rounds linked to administrative records | Employer encouragement lifts take-up from 47% to 83%; benefits 10–40% greater where encouraged; average time saved 2.8% of hours; earnings effects above 1% ruled out | PDF introduction | Chatbots, not agents; encouragement is a thin proxy for architecture; time savings self-reported |
| Yotzov, Bloom and others, "Firm Data on AI" (NBER 34836, revised Oct 2026), [page](https://www.nber.org/papers/w34836) | Nearly 9,000 executives, 7 countries | 78% of firms use AI; labour productivity growth up 0.2% a year over three years; no net employment effect; 2% of firms account for over half of spending | Abstract page; full PDF blocked | Executive self-report; no organisational variables in the abstract |
| Stanford Digital Economy Lab, 51 deployments (2026), [PDF](https://digitaleconomy.stanford.edu/app/uploads/2026/03/EnterpriseAIPlaybook_PereiraGraylinBrynjolfsson.pdf) | 51 cases, 41 organisations, interviews | 77% of hardest challenges non-technical; escalation-based oversight 71% median gain versus 30% approval-based; model "interchangeable" in 42% | **Not reopened**: figures are from the earlier pass's notes in `prior_art.md` | Success-selected, anonymised, self-reported, n=51 |
| Agent benchmarks: [TheAgentCompany](https://arxiv.org/abs/2412.14161), [CRMArena-Pro](https://arxiv.org/abs/2505.18878), [multi-agent failure taxonomy](https://arxiv.org/abs/2503.13657), [Harness-Bench](https://arxiv.org/abs/2605.27922), [harness sensitivity](https://arxiv.org/abs/2605.26731) | Simulated workplaces; 1,600+ annotated traces; 5,194 runs; 432 runs | Best agent completes 30% of tasks; 58% single-turn success falling to about 35% multi-turn; better role specification alone adds 9.4 points with the same model | Abstracts; one figure from the taxonomy paper's body | Synthetic settings; "harness" here is technical, not organisational |

**Figures that support the thesis**

- Same model, better role specification: +9.4 points of task success (multi-agent failure taxonomy).
- Employer encouragement: take-up 47% to 83%, benefits 10–40% greater (Denmark).
- BCG's 5 / 35 / 60 split and McKinsey's roughly 3x workflow-redesign gap. These are weak supports because they are self-reported, and the McKinsey figure is unverified.

**Figures that cut against it or point to another constraint**

- Even in encouraging firms, time saved averages 2.8% and earnings effects are nil. Executives report 0.2% a year productivity growth. The whole effect is small, so there is little variance for organisation to explain yet.
- Model capability still binds. Multi-turn success is about 35%. In the harness-sensitivity study, heavier harnesses cut one frontier model's success by 29–38 points while a strict harness was best for another, so more structure is not uniformly better.
- In the Stanford cases, 35% of advanced-task deployments rated model choice critical.
- The local dataset's own model-improvement cases.

**Statistics to avoid**

- **"95% of GenAI pilots fail" (MIT NANDA, 2025).** I read the report from a mirror copy. It rests on 52 organisations interviewed, 153 conference survey responses and 300 public announcements. The 5% is the share of task-specific tools reaching "successfully implemented", defined as users or executives having "remarked" a sustained impact. The report itself says the figures are "directionally accurate" and that "success definitions may differ".
- **BCG's "10-20-70".** In this report it appears as a model label, not a measured finding.
- **"80% of AI projects fail" (attributed to RAND).** UNVERIFIED; I did not open it.

## C. Overall

**Thin.** The local dataset contributes nothing causal: it has no value measure and no organisational measure, and its one relevant cut (process parts versus status) shows no association. Public evidence is directionally consistent with the thesis: large surveys link workflow redesign to reported value, the Danish study links employer action to adoption and benefit, and benchmarks show the same model performing differently under different specifications. But the surveys are self-reported, cross-sectional and produced by firms that sell transformation. The rigorous studies find small aggregate effects and measure only crude organisational proxies. The benchmark work varies the technical harness, not organisational architecture. No public study I found varies organisational explicitness while holding the model fixed and measures business outcomes, so that experiment remains the open contribution.

Scripts are in `/tmp/claude-0/-home-user-project-atlas/c794bdb2-05b4-51b2-8062-77ca1e74ec4c/scratchpad/analyst/` and downloads in `/tmp/claude-0/-home-user-project-atlas/c794bdb2-05b4-51b2-8062-77ca1e74ec4c/scratchpad/analyst_dl/`. No repository file was modified.