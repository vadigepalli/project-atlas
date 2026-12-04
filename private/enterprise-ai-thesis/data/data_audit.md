# Public-data audit for the "Enterprise Calendar"

Audit date: 3 December 2026. Question: is there enough public data to build three clocks (capability, reliability, delegation) for eight enterprise workflows and roll them up by industry?

**Short answer: partly.** Capability can be built for most desk workflows, but from benchmarks that are not comparable with each other. Reliability is published as a time series only for software. Delegation is measured for software and almost nowhere else. The industry roll-up is feasible from free federal data, with one modelling step (there is no direct "hours at a screen" variable).

## How to read this file

- **Read status** says how each source was checked:
  - *Read in full*: page or file opened and its content inspected.
  - *Read in part*: page opened, but some content (charts, JS tables) was not readable.
  - *Snippet only*: known from search-result summaries; numbers are unverified.
  - *Blocked*: fetch refused.
- Numbers marked **(unverified)** come from snippets or secondary sites.
- Model names are quoted as the sources print them.
- Raw downloads used for checking sit in the session scratch directory, not in this project.

## 1. Verdict per clock

| Clock | Verdict | Why |
|---|---|---|
| Capability | Buildable, with seams | METR gives a dated horizon series for software and ML research only. Occupational benchmarks (GDPval, RLI, APEX-Agents, Vals) cover legal, finance, consulting and freelance work, each with its own metric and a short history (12 to 14 months). |
| Reliability | Software only as a series | METR publishes 50% and 80% horizons, but the 80% figure is a by-product of the same fit and nothing is published above 80%. Outside software there are single vendor-reported numbers with no common definition. |
| Delegation | Software measured, rest proxy | Anthropic's autonomy and Economic Index data are the only behavioural sources. They cover Anthropic products only and are dominated by coding. Firm surveys (Census BTOS) give adoption by sector and function, not autonomy granted. |

## 2. Workflow by clock grid

Ratings: **M** = measured, **P** = partial or proxy, **N** = no public data.

| Workflow | Capability | Reliability | Delegation |
|---|---|---|---|
| Software engineering | M: METR horizons, MirrorCode | M: METR 80% horizon; AIDev merge rates (to Aug 2025) | M: Anthropic autonomy study, Claude Code report, OpenAI Enterprise Signals |
| Customer service | P: tau-bench family (simulated) | P: vendor resolution rates (Fin, Agentforce), undefined and undated | P: AEI task shares and autonomy score; BTOS function supplement |
| Legal and contract review | M: Vals Legal Index, HLAB, APEX-Agents law, GDPval lawyers | P: same benchmarks give pass rates, no production data | P: AEI by SOC; OpenAI Codex growth by function |
| Finance and accounting back office | P: Vals Finance Agent and Tax Agent, APEX-Agents banking, GDPval accountants; nothing on close or reconciliation | N: no published production accuracy | P: AEI by SOC; BTOS finance function |
| Marketing content | P: GDPval and RLI partly; no dedicated benchmark | N | P: AEI artifact type "marketing_or_social_content"; BTOS (sales and marketing is the top AI function) |
| Analytics and reporting | P: DABstep, Spider 2.0, DAB (academic, no dated frontier series found) | N | P: AEI request and artifact categories |
| Supply chain and merchandise planning | P: InventoryBench, SupChain-Bench, AIM-Bench (one-off papers) | N | N: nothing beyond sector-level adoption |
| Frontline store and field work | P: METR cross-domain note (robotics, driving); Anthropic robot-exposure file | N | N |

Count: 4 cells measured, 14 partial, 6 empty. Three of the four measured cells are software.

## 3. Source inventory

### 3.1 Capability: METR

| Source | URL | Measures | Time coverage | Granularity | Download | Licence | Read status |
|---|---|---|---|---|---|---|---|
| METR Q4 2026 capability update (20 Nov 2026) | https://metr.org/blog/2026-11-20-q4-2026-capability-update/ | 50% and 80% time horizons on TH1.1 (222 tasks), TH2 (36 tasks, 12 families) and MirrorCode (75 tasks); a new capability index; lifecycle-cost horizon | Models released Mar 2024 to 22 Sep 2026 | Per model, per task set; per-task success rates | Yes: a JSON file behind every figure (about 60 files) | Not stated on the page | Read in full (text and two figure files) |
| METR time-horizons page | https://metr.org/time-horizons/ | TH1.1 horizons, 50% and 80%, with confidence intervals | Models to Apr 2026; page frozen 8 Sep 2026 | Per model; per task per model (runs and successes) | Yes: `benchmark_results_1_1.yaml`, `task_results_1_1.yaml`; code at github.com/METR/eval-analysis-public | CC BY 4.0 | Read in full (both YAML files downloaded) |
| METR limitations note (22 Jan 2026) | https://metr.org/notes/2026-01-22-time-horizon-limitations/ | Caveats on interpreting horizons | n/a | n/a | No data | Not stated | Read in full |
| METR cross-domain horizons (14 Jul 2025) | https://metr.org/blog/2025-07-14-how-does-time-horizon-vary-across-domains/ | Horizons re-derived from nine outside benchmarks: software, computer use, maths, science questions, video, driving, robotics | To mid-2025 | Per benchmark | Code at github.com/METR/cross-domain-horizon | Not checked | Read in full |

What METR does and does not cover:

- **Domain.** Tasks are software, ML research, cyber, optimisation contests and games. The Q4 report's own framing is "AI R&D-relevant" capability. No customer service, legal, finance, marketing or supply-chain tasks.
- **Judgment tasks.** TH2 has only 5 "hard-to-verify and judgment" tasks out of 36.
- **Messiness.** The January note lists low context, poor definition and messiness as ways real work differs from the suite. No messiness-split series is published in the Q4 report.
- **Human interaction.** The note states the suite has no tasks with multi-turn human interaction.
- **Visual computer use.** The cross-domain note puts horizons 40 to 100 times shorter than software, about two years behind.
- **Occupational gap.** The same note says management and nursing are "mostly unrepresented".

### 3.2 Capability: occupational and freelance benchmarks

| Source | URL | Measures | Time coverage | Granularity | Download | Licence | Read status |
|---|---|---|---|---|---|---|---|
| Remote Labor Index leaderboard (Scale AI, CAIS) | https://labs.scale.com/leaderboard/rli | Share of real freelance projects where the AI deliverable is accepted as at least as good as the paid human's | Oct 2025 launch to current; 25 models | Per model overall. 240 projects from 23 Upwork categories. No per-category scores | No: 230 projects private, 10 public | Paper CC BY 4.0 (arXiv 2510.26787) | Read in full (page carries no update date) |
| CAIS RLI update (1 Jul 2026) | https://safe.ai/blog/significant-increase-in-digital-labor-automation | Scores for three mid-2026 models, set-up, caveats | Oct 2025 to Jul 2026 | Per model | No | Not stated | Read in full |
| GDPval (OpenAI) | https://openai.com/index/gdpval/ | Blind expert comparison of model versus human deliverable; win or tie rate | Sep 2025 onward | 44 occupations, 9 sectors, 1,320 tasks; 220-task public gold set | Gold subset public; leaderboard at evals.openai.com | Not stated | Read in full (intro page). Leaderboard page returned no content |
| GDPval scores, third-party tracker | https://aireleasetracker.com/md/benchmark/gdpval-winrate | Lab-reported win or tie rates | Dec 2025 to Apr 2026, 8 models | Per model only | Page text | n/a | Read in full; secondary source |
| GDPval on Epoch AI | https://epoch.ai/benchmarks/gdpval | Description of the benchmark | n/a | n/a | Scores not in page text | Not stated | Read in part |
| APEX-Agents (Mercor) | https://arxiv.org/abs/2601.14242 ; https://www.mercor.com/apex/apex-agents-leaderboard/ | Pass rate on long cross-application tasks written by bankers, consultants and corporate lawyers | Jan 2026 to Nov 2026 | v1: 480 tasks. v1.1 (Sep 2026): 80 tasks in each of three fields | Paper says prompts, rubrics, files and harness are released | Paper CC BY 4.0 | Abstract read in full; Mercor leaderboard blocked (403) |
| APEX-Agents scores via Pydantic | https://pydantic.dev/models/benchmarks/apex/ | Pass@1 for 60 models with standard errors | Updated 25 Nov 2026 | Per model overall; no per-field split | Page text; credits Epoch AI | CC BY 4.0 (as stated for the Epoch data) | Read in full; secondary source |
| Vals Legal Index | https://www.vals.ai/benchmarks/legal_index | Composite of legal research, agentic drafting and review (HLAB-Vals-1.1), and tax, weighted by law-office revenue | v1 released 23 Oct 2026; updated 2 Dec 2026 | Per model | No raw data; labelled proprietary; no history on the page | Proprietary | Read in full |
| Vals Finance Agent, Finance Index, LegalBench, Legal Research | https://www.vals.ai/benchmarks/finance_index (and sibling pages) | Analyst-style questions over filings; tax agent tasks | 2025 to Oct 2026, versioned | Per model | Dated archive pages exist | Not checked | Snippet only |
| tau-bench family (Sierra) | https://github.com/sierra-research/tau-bench | Simulated customer-service agent with tools and policy; pass^k measures consistency over k trials | 2024 onward; domains retail, airline, telecom, banking | Per model, per domain | Open source | Not checked | Snippet only |
| Data-analysis agent benchmarks (DABstep, Spider 2.0, DAB, FDABench) | https://arxiv.org/abs/2506.23719 | Multi-step data analysis; DABstep uses 450+ tasks from Adyen workloads | 2025 to 2026 | Per model | Public leaderboards | Not checked | Snippet only |
| Inventory and supply-chain benchmarks (InventoryBench, SupChain-Bench, AIM-Bench) | https://arxiv.org/abs/2602.12631 | LLM agents on inventory control and supply-chain orchestration | Single papers, 2025 to 2026 | Per model | Varies | Not checked | Snippet only |

Notes on comparability:

- RLI's authors report that the time-horizon model fits RLI poorly: success does not fall as human completion time rises. Horizons and automation rates cannot be put on one axis without an assumption.
- RLI's automated judge overstated human-graded scores by 2.3 to 3 times in July 2026. Only human-graded numbers should be used.
- GDPval tasks are one-shot with no iteration or ambiguity handling. Reported inter-rater agreement on the gold set is 71% **(unverified)**.
- APEX-Agents rose from 24% to over 80% in ten months and is close to saturation. Mercor sells data to the labs it scores. The judge is an LLM with a reported 8% false-negative rate.

### 3.3 Reliability: production and near-production figures

| Source | URL | Measures | Time coverage | Granularity | Download | Read status |
|---|---|---|---|---|---|---|
| METR 80% horizons | figure file `1dfa453dcd603b2d.json` on the Q4 page | Task length at 80% success | Mar 2024 to Sep 2026 | Per model, per task set, with 80% and 95% intervals | Yes (JSON) | Read in full |
| AIDev dataset and studies | https://arxiv.org/abs/2602.08915 | Acceptance rate of agent-written pull requests on GitHub | Data to about Aug 2025 | Per agent, per task type; 33,596 pull requests | Yes (Zenodo) | Snippet only |
| Fin (Intercom, now Salesforce) | https://fin.ai/en/drlp/ai-agent | "Resolution rate": 76% average, 79% headline | Undated; trend chart with no values | Vendor aggregate | No | Read in full |
| Salesforce Agentforce and State of Service | https://www.salesforce.com/service/resources/state-of-service-ai-agents-edition/ | Share of AI-involved cases resolved autonomously (40%, survey); Help Agent 70% of 4.3M inquiries | Survey Mar to Apr 2026 | Vendor or survey aggregate | No | Snippet only **(unverified)** |
| Anthropic Economic Index task success | https://www.anthropic.com/research/anthropic-economic-index-january-2026-report | Classifier-judged task success in real usage | One week, Nov 2025 (fourth release only) | Per O*NET task and request cluster | Yes (see 3.4) | Read in full |
| Anthropic Claude Code expertise report (16 Jun 2026) | https://www.anthropic.com/research/claude-code-expertise | Verified and partial success in Claude Code sessions | Oct 2025 to Apr 2026; about 400,000 sessions | Software versus other occupations; by expertise | No | Read in full |
| OpenAI Enterprise Signals customer outcomes | https://openai.com/signals/enterprise-data/ | Single-company claims (for example Travelers: 85 to 90% of users complete claims filing) | 2026 | Anecdotes | No | Read in full |

Why the reliability clock is the weakest:

- METR's January note says the 80% horizon is "not fully independent" of the 50% horizon and was "kind of an afterthought".
- The same note says 99%+ horizons "cannot be fit at all" and that real tasks may "require 98%+ success probabilities to be worth automating".
- Vendor resolution rates define neither "resolution" nor the period. Fin's 76% is conditional on conversations Fin had the chance to answer.
- No public source gives legal, finance, marketing, analytics or supply-chain error rates in production.

### 3.4 Delegation: usage and autonomy

| Source | URL | Measures | Time coverage | Granularity | Download | Licence | Read status |
|---|---|---|---|---|---|---|---|
| Anthropic Economic Index dataset | https://huggingface.co/datasets/Anthropic/EconomicIndex | Share of Claude usage by task and occupation; automation versus augmentation; AI autonomy score; human time with and without AI; task success (fourth release) | Six releases, Feb 2025 to Jun 2026. Latest covers Apr and May 2026 monthly | O*NET task (about 18,800 statements) up to work-activity groups; SOC detailed occupation and major group; request topics; country and US state. Two sources: Claude.ai and first-party API | Yes: CSV files, 105 files in total | Data CC BY, code MIT (dataset card metadata says MIT) | Read in full (file tree and two data-documentation files; data CSVs not opened) |
| Anthropic Economic Index reports | https://www.anthropic.com/research/economic-index-june-2026-report | Narrative findings; Jun 2026 adds artifact types and a user survey of about 9,700 | Jan, Mar, Jun 2026 | n/a | Via dataset above | n/a | Jan and Jun reports read in full; Mar report snippet only |
| Anthropic "Measuring AI agent autonomy in practice" (18 Feb 2026) | https://www.anthropic.com/research/measuring-agent-autonomy | Turn duration, auto-approve rate, interruption rate in Claude Code; human involvement and domain mix of API tool calls | Oct 2025 to Jan 2026 | Product level; domain shares only as "software nearly 50%, others a few points each" | No (methods appendix PDF only) | n/a | Read in full |
| Anthropic labour-market and robot-exposure files | same dataset, folders `labor_market_impacts/`, `robot_exposure/` | Job exposure, task penetration, robot exposure by task and occupation | Undated | Task and occupation | Yes (CSV) | CC BY | File list read; contents not opened |
| OpenAI Enterprise Signals (12 Aug 2026) | https://openai.com/signals/enterprise-data/ | Agentic share of enterprise output tokens; frontier versus typical firms; industry rank tables; Codex growth by function | Jan to Jun 2026 | 8 industries as ranks, not levels; a few functions | No | n/a | Read in full |
| OpenAI State of Enterprise AI 2025 | https://openai.com/index/the-state-of-enterprise-ai-2025-report/ | Usage plus a 9,000-worker survey across about 100 enterprises | Dec 2025 | By function, self-reported | PDF only | n/a | Snippet only |
| Microsoft "Working with AI" | https://github.com/microsoft/working-with-ai | AI applicability score from Bing Copilot conversations, with a physical-task flag | Jan to Sep 2024 only | 785 detailed SOC codes; O*NET intermediate work activities | Yes (CSV) | CC BY 4.0 | Read in full (repo page) |
| WORKBank (Stanford) | https://futureofwork.saltlab.stanford.edu | Worker-desired and expert-rated level of human involvement (five-level Human Agency Scale) | Jan to May 2025 | 844 tasks, 104 occupations, 1,500 workers | Stated as public on GitHub and Hugging Face | Not checked | Snippet only |
| Census BTOS, AI use | https://www.census.gov/hfp/btos/data_downloads | Share of firms using AI in the last two weeks and expecting to in six months; AI supplement covers 15 business functions | Biweekly since Sep 2023. Question reworded Nov 2025, so the series breaks there | National, NAICS sector, state, firm size | Yes (XLSX). Downloads page needs JavaScript, so the file list was not confirmed here; a copy of `BTOS_National.xlsx` sits in the Anthropic dataset | US government work | Read in part; Census summary article of 26 May 2026 read in full |
| Census working paper CES-WP-26-25 | https://www.census.gov/library/working-papers/2026/adrm/CES-WP-26-25.html | AI use by firm, business function and worker task | Nov 2025 to Jan 2026 | Function and sector | PDF | n/a | Snippet only |
| Federal Reserve note on AI adoption (3 Apr 2026) | https://www.federalreserve.gov/econres/notes/feds-notes/monitoring-ai-adoption-in-the-u-s-economy-20260403.html | Compares BTOS, the Real-Time Population Survey (workers) and the Atlanta Fed business survey | To end 2025 | Sector | Accessible-data tables per figure | US government work | Read in full |
| Ramp AI Index | https://ramp.com/data/ai-index | Share of Ramp customers paying for AI tools | Monthly to Oct 2026 | Sector, firm size; some series on FRED | Partly | n/a | Snippet only |

What "delegation" data actually exists:

- Behavioural autonomy data (turn length, auto-approval, interruptions) exists for one product, Claude Code, which is nearly all software.
- The Economic Index gives an `ai_autonomy_mean` (1 to 5 scale) and automation share per task and per occupation. That is the only cross-workflow delegation series, and it is classifier-judged from Anthropic traffic only.
- BTOS measures whether a firm uses AI at all, not how much authority it grants.
- No successor to the February autonomy study with updated turn-length or auto-approve figures was found.

### 3.5 Industry roll-up: labour statistics

| Source | URL | Measures | Time coverage | Granularity | Download | Licence | Read status |
|---|---|---|---|---|---|---|---|
| BLS Occupational Employment and Wage Statistics | https://www.bls.gov/oes/tables.htm | Employment and wages by occupation and industry | Annual; latest May 2025 | National industry-specific file `oesm25in4.zip` (industry by occupation); all-data file `oesm25all.zip` | Yes (XLSX), free. Scripted download returned 403; needs a browser | US government work | Tables page read in full; files not opened |
| BLS Occupational Outlook Handbook | https://www.bls.gov/ooh/ | Pay, education, employment and ten-year projection per occupation profile | 2024 base, 2034 projection (per the Karpathy extract) | 342 profiles in the Karpathy extract | HTML pages; blocks scripted access | US government work | Read in part |
| O*NET 31.0 database | https://www.onetcenter.org/database.html | Task statements (18,838 rows), task ratings, work activities, work context (305,389 rows) | Current release; site updated 6 Oct 2026 | O*NET-SOC occupation by descriptor | Yes: Excel, CSV, JSON, SQL | CC BY 4.0 | Read in full (Work Context and Content Model files downloaded and parsed) |
| Karpathy US job market visualizer | https://karpathy.ai/jobs/ ; https://github.com/karpathy/jobs | Treemap of BLS handbook occupations with an LLM-scored 0 to 10 "digital AI exposure" | One snapshot | 342 occupations with SOC code, pay, 2024 jobs, 2034 projection | Yes: `occupations.csv`, `occupations.json`, `scores.json`, scrapers and scoring code | No licence file seen in the repo root; no licence stated on the site | Site and repo page read in full; CSV and scores downloaded |

Screen-based share of work hours, by industry:

- **No direct variable.** O*NET Work Context has no "time at a computer" item. The 57 context elements were listed from the downloaded file.
- **Usable proxies in O*NET:**
  - Work Activity 4.A.3.b.1 "Working with Computers" (importance and level).
  - Work Context 4.C.2.d.1.a "Spend Time Sitting".
  - Work Context 4.C.1.a.2.h "E-Mail".
  - Work Context 4.C.2.d.1.g "Spend Time Using Your Hands to Handle, Control, or Feel Objects".
  - Work Context 4.C.2.a.1.a "Indoors, Environmentally Controlled".
- **Alternative task-level flags:** Microsoft `physical_tasks.csv` and Anthropic `robot_exposure_tasks.csv` classify each O*NET task.
- **Recipe:**
  1. Score each occupation's screen share from the proxies above, or from task flags weighted by O*NET task ratings.
  2. Map O*NET-SOC to SOC 2018.
  3. Weight by OEWS employment in each industry.
- **Hours.** OEWS counts jobs, not hours. A true hours weighting needs Current Population Survey or American Community Survey hours by occupation, or an equal-hours assumption.
- **Karpathy's scores** are a single LLM's rough estimate, described on the site as "not a report, a paper, or a serious economic publication". With no licence, reuse rights are unclear. The underlying BLS data is public and can be rebuilt.

## 4. Key current numbers

| Item | Value | Source | Read status |
|---|---|---|---|
| METR doubling time, TH1.1 and TH2 pooled, 50% horizon | 3.61 months (95% CI 2.08 to 4.94), about 110 days | METR Q4 2026 | Read |
| METR doubling time, TH2 verifiable only | 1.65 months (95% CI 0.79 to 3.99) | METR Q4 2026 | Read |
| Earlier METR trend, 2023 onward, TH1.1 | 128.7 days (CI 104 to 158) | `benchmark_results_1_1.yaml` | Read |
| Latest pooled 50% horizon | GPT-6 Astra 40 h (95% CI 13 to 2,645); Opus 5.5 39 h (12 to 1,253) | METR Q4 2026 | Read |
| Latest 80% horizon, TH2 verifiable | GPT-6 Astra 5.4 h (1.0 to 34.2); Opus 5.5 3.0 h (0.7 to 23.0); Fable 5.1 3.2 h (1.1 to 15.7) | METR Q4 figure JSON | Read |
| 80% horizon doubling time | TH1.1 2.79 months (1.02 to 3.84); TH2 1.63 months (0.83 to 3.84) | METR Q4 figure JSON | Read |
| 50% versus 80% gap, same task set (TH1.1) | 4 to 10 times; for example Mythos Preview 17.4 h versus 3.1 h (5.6 times) | `benchmark_results_1_1.yaml` | Read |
| 50% versus 80% gap, latest models | About 7 to 13 times (40 h pooled versus 5.4 h TH2). Task sets differ, so this is indicative only | Derived from the two rows above | Derived |
| Remote Labor Index, top score | Claude Fable 5.2 41.25%; next Opus 5.5 21.25%, GPT 6 Astra 20.83% | Scale leaderboard (undated) | Read |
| Remote Labor Index history | 2.5% at launch (Oct 2025); 15.8% Fable 5 (1 Jul 2026) | CAIS blog | Read |
| GDPval win or tie, latest found | GPT-5.5 84.9% (Apr 2026); Opus 4.7 80.3%. Nothing later found | Third-party tracker of lab-reported scores | Read, secondary **(unverified against OpenAI)** |
| APEX-Agents pass@1, top | Gemini 4 Carbon 84.2% (SE 4.3); launch best 24.0% (Jan 2026) | Pydantic page crediting Epoch; arXiv abstract | Read, secondary |
| Vals Legal Index, top | Gemini 4 Neon 78.36% (2 Dec 2026). Agentic legal sub-benchmark HLAB top 27.08% (snippet) | Vals | Index read; HLAB snippet only |
| Claude Code turn length | Median about 45 s; 99.9th percentile rose from under 25 min to over 45 min (Oct 2025 to Jan 2026) | Anthropic autonomy study | Read |
| Claude Code auto-approve | About 20% of sessions for new users; over 40% by 750 sessions | Anthropic autonomy study | Read |
| API tool calls | Software nearly 50%; 73% with a human in the loop; 0.8% irreversible | Anthropic autonomy study | Read |
| Claude Code planning versus execution | Users make about 70% of planning and about 20% of execution decisions | Anthropic Claude Code report | Read |
| Usage task success | Claude.ai 67%, API 49%; API 50% point at about 3.5 h of human time (Nov 2025) | Economic Index, Jan 2026 | Read |
| Automation share | API about three-quarters; Claude.ai 45% automation, 52% augmentation (Nov 2025) | Economic Index, Jan 2026 | Read |
| OpenAI agentic share | 64% of enterprise Codex plus ChatGPT output tokens (Jun 2026) | OpenAI Enterprise Signals | Read |
| Firms using AI (US) | 19.8% overall; Information 39.7%; Finance and Insurance 33.9%; Retail about 14% (3 May 2026) | Census article | Read |
| Ramp paid adoption | 56.8% of Ramp businesses (Oct 2026); Retail 49.9%; Accommodation and Food 35.0% | Ramp | Snippet only **(unverified)** |
| Fin resolution rate | 76% average, undefined and undated | fin.ai | Read |

## 5. Biggest holes

1. **Reliability outside software.** No time series of production success rates for any non-software workflow. Proxy: Economic Index task-success by O*NET task (one week, classifier-judged, self-selected tasks) plus tau-bench pass^k for customer service. Weak.
2. **Delegation outside software.** Autonomy granted is observed only in Claude Code. Proxy: Economic Index autonomy score and automation share by occupation, cross-checked with the BTOS function supplement and WORKBank's desired-autonomy ratings. Usable, but single-vendor.
3. **Capability series for marketing, analytics, supply chain and frontline work.** No dated frontier series. Proxy: GDPval occupations nearest each workflow and RLI categories, neither published per category. For frontline work the only signal is the robotics and driving horizons in METR's 2025 cross-domain note.

Further gaps worth flagging:

- GDPval and RLI per-occupation or per-category scores are not published, so workflow-level capability must use overall scores.
- The BTOS AI series breaks in November 2025 when the question changed.
- METR's main time-horizons page stopped updating in September 2026; newer horizons live only in the Q4 report's figure files.
- Confidence intervals on recent horizons are very wide (upper bounds in the thousands of hours), so calendar dates derived from them carry large error.

## 6. Fetch log: what could not be opened

- `mercor.com` APEX-Agents leaderboard: 403.
- `evals.openai.com/gdpval/leaderboard`: page returned a title only.
- `census.gov/hfp/btos/data_downloads`: JavaScript-only page; file list not confirmed.
- `bls.gov` file downloads and handbook via script: 403 (the tables page itself opened through the page reader).
- GitHub API for `karpathy/jobs`: not enabled in this session; the repo page and raw files were readable.
- METR Q4 report: only two of about 60 figure files were opened.
