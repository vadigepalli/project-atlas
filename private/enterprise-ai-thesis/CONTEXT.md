# Enterprise AI long-form piece: full working context

Handoff file written 4 December 2026, for continuing this work in another thread. It records where the project stands, how it got there, what has been verified, and what is still open. Companion files are listed at the end.

## 1. The project

- **Goal:** a substantial, well-researched, novel long-form piece on how enterprises should navigate AI, in the spirit of Ethan Mollick's and Leopold Aschenbrenner's writing. Audience: enterprise AI heads and leaders. Length is flexible (20 to 50 pages).
- **Mix:** what is happening today, what others are saying (cited), some speculation, some "AGI-pilled" material.
- **Working method:** settle the thesis first (the what and why it matters), then check what data exists and what original contribution is possible, then expand. Build one section at a time, in about five sections.

## 2. Standing constraints

- All research is external (Substack, X, lab blogs, papers, consultancy reports). Nothing from the author's employer may be cited; only the obvious public association exists.
- Solo publication. The earlier co-authored book is a starting point and is cited once as earlier work. Do not use its frameworks or vocabulary (the Enterprise Brain, CCRAG, Governor, Glass Box, Self-Scaling Enterprise, horizontal operating system), to avoid ownership conflict with the book's owners. Do not position this as Part 2 of the book.
- First reader is Chandhu (co-author), for reaction. Nothing is being posted yet.
- Privacy rule used in research: do not put the author's name, employer, book or project in web searches or agent briefs. Lowe's and Home Depot were excluded from the evidence research.

## 3. How the thesis evolved

| Step | Idea | Outcome |
|---|---|---|
| a | "Planning on a rising river" | Starting point |
| b | Absorption rate matters more than model access; some AI investments depreciate and some appreciate | Found to be crowded (see prior art) |
| c | Evidence dataset: what happened to the AI "class of 2023–24" | Built (section 5); the brief based on it was rejected by the author as the wrong direction |
| d | Four candidate theses: the enterprise calendar, the overhang, building on moving ground, the measurement problem | Author chose the first |
| e | "Enterprise Calendar": three clocks (capability, reliability, delegation), the workflow as the unit, three company archetypes (digital-work, regulated knowledge, frontline-heavy), a Karpathy-style public-data tool | Sample tool built; five-agent review said drop the dated forecast (section 6) |
| f | **Current:** "The Enterprise Is the Agent's Harness" manuscript, backed by an experiment on a synthetic company, Atlas Industries | Active direction (sections 7 and 8) |

## 4. Prior art

Full notes with quotes are in `data/prior_art.md`.

- **Bain, Technology Report 2026, "The AI-Native Enterprise: Absorption Is the New Advantage"** (29 Sept 2026). Uses "absorption speed" and uses "harness" in an enterprise sense. Must be credited.
- **Tian Pan, "The Two-Speed Roadmap"**: compounding versus depreciating bets.
- **Ethan Mollick**: "The Bitter Lesson versus The Garbage Can"; "The Organizational AI Gap" (30 Nov 2026); "Leadership, Lab, Crowd".
- **Narayanan and Kapoor, "AI as Normal Technology"**: slow absorption can be rational.
- **Cohen and Levinthal**: absorptive capacity.
- **Others on the absorption theme:** Accenture, Forrester, Quantium, an InformationWeek piece (sponsored by Reltio).
- **Calendar-style prior art:** AI Job Countdown (per-occupation dates anchored on METR, with sliders); Craig Hepburn, "The Three Clock Problem" (July 2026); Anthropic's "deployment overhang"; McKinsey adoption scenarios; Karpathy's March 2026 jobs visualiser (342 BLS occupations scored 0–10 by an LLM, pulled within hours after being misread).
- **Harness and agent benchmarks:** Harness-Bench (arXiv 2605.27922); "Stop Comparing LLM Agents Without Disclosing the Harness" (2605.23950); "Harness Sensitivity Is Non-Monotone Across LLM Agent Tiers" (2605.26731); TheAgentCompany (CMU). Abstracts or search results only.
- **Unverified:** Era by Eon (arXiv 2609.09853); ORGWorld (arXiv 2612.04464). **Not found in a search:** CoworkerBench (cited by the other AI tool as arXiv 2611.36650, with figures 92.8% / 69.7% / 61.3%). All three need confirming at the source before the manuscript relies on them.

## 5. The evidence dataset (class of 2023–24)

**What it is:** 73 AI initiatives, 65 first announced in 2023–24 (20 large incumbents, 19 digital and AI-native companies, 26 frontier labs and their platform arms). Each is split into parts, and each part is coded as kept, extended, replaced, removed or unknown, with a source. 294 coded parts: 142 kept or extended, 73 replaced or removed, 79 unknown.

**Share replaced or removed, of parts with a known fate:**

| Group | Known fates | Replaced or removed |
|---|---|---|
| Incumbents | 44 | 14% |
| Digital and AI-native | 70 | 36% |
| Frontier labs | 101 | 42% |

| Layer | Known fates | Replaced or removed |
|---|---|---|
| Data and context access | 18 | 11% |
| Tool and system integration | 43 | 23% |
| Governance and controls | 11 | 27% |
| Scaffolding and orchestration | 51 | 29% |
| Evals and testing | 9 | 33% |
| Vendor product or packaging | 42 | 43% |
| Custom or fine-tuned models | 18 | 50% |

**Why parts were replaced (my coding of the 73):** 33 vendor consolidation, rename or re-platform; 13 business or organisational decision; 12 newer model swapped in; 7 first design failed in use; 7 no reason given; 1 off-the-shelf product displaced a custom build.

**Main findings:**
- No documented case, among the 2023–24 initiatives, of scaffolding retired because a better model made it unnecessary. The consensus mechanism is not visible in public evidence.
- Incumbents almost never rebuild in public: of 20, 13 simply expanded and one was truly rebuilt (Thomson Reuters' CoCounsel).
- Eight lab features launched in 2023–24 were retired or given an end date, with a median life of 15 months (ChatGPT plugins 13 months, Assistants API 33, custom GPTs 37).

**Limits:** disclosure bias (labs publish deprecations, incumbents do not); hand-picked sample; one person's coding, applied once; the "process or org redesign" layer was excluded because product renames polluted it; three incumbent cases rest on search results only.

**Status:** the brief built on this (`brief_for_chandhu.md`) is superseded. The data may be reused as supporting evidence.

## 6. The Enterprise Calendar idea and why it was dropped

- A sample interactive tool was built with placeholder data: `sample/index.html`, also published as a private artifact at https://claude.ai/artifact/ANLWMFwpW59VLXYZZdZgPf.
- Five independent review agents assessed it:
  - **Red team:** the capability clock misuses METR; the dates are only lag constants; dated forecasts have a poor record.
  - **Demand:** leaders care a lot about "what is holding it back"; low odds of going viral, moderate odds of becoming a reference.
  - **Brand:** a forecast risks harm; the delegation angle fits; suggested a peer survey.
  - **Novelty:** partly done already (AI Job Countdown).
  - **Data:** of 24 workflow-by-clock cells, 4 are measured, 14 rest on proxies, 6 are empty.
- **What survives:** the delegation gap, a named binding constraint per workflow, and the enterprise workflow as the unit of analysis.
- **Known errors in the sample:** it uses a 27-hour frontier and labels the horizon "hours unattended". Both are wrong (see METR below).

**Verified METR figures** (November 2026 report, read directly): doubling time 3.61 months (95% CI 2.08–4.94); 50% time horizon about 40 hours for GPT-6 Astra (CI 13–2,645) and 39 hours for Opus 5.5; 80% horizon 5.4 hours and 3.0 hours. METR states: "Time horizon is not the length of time AIs can work independently."

**Other data points collected:**
- Remote Labor Index: 2.5% (Oct 2025) to 41.25% (Scale leaderboard, undated).
- KPMG Q4 pulse: agent deployment fell from 42% to 26%.
- Anthropic autonomy study: 99.9th percentile Claude Code turn length rose from under 25 to over 45 minutes; auto-approve used by about 20% of new users and over 40% of experienced ones.
- Census BTOS: 19.8% of firms use AI.
- An inventory of public sources for the three clocks is in `data/data_audit.md`.

## 7. Current direction: the organisational harness manuscript

Plan drafted in another AI tool, then reviewed here.

- **Working title:** "The Enterprise Is the Agent's Harness: Why Organizational Architecture May Become the Binding Constraint on Enterprise AI". Standalone, 25–30 pages, about 7,500 words, ten sections.
- **Central claim:** organisational structures, decision rights, institutional knowledge and operating mechanisms may become a primary determinant of how effective AI is inside an enterprise.
- **Framework:** four propositions; five harness layers (knowledge, process, authority, judgment, intent) plus a feedback mechanism; "organisational debt" in the same five kinds; access, authority and accountability as three separate questions.
- **Other planned content:** an economics chapter (Teece; the Productivity J-Curve), a counterarguments chapter, implications, a four-week sprint (7 Dec to 3 Jan), and a conceptual Version 1 followed by an empirical Version 2.
- **Reframed research question:** what makes one enterprise structurally better at converting intelligence into economic value than another?

**My assessment:** the strongest direction so far. Recommended changes:
1. Make the experiment the centre of the paper (the plan gave it 4 of 30 pages).
2. Use a fair baseline, test each harness layer separately, have someone else write and score the scenarios, and write the hypotheses down before running.
3. Use three or four model tiers. The headline question becomes: does the harness advantage shrink or grow as models improve?
4. Credit Bain's use of "harness".
5. Pilot first: one workflow, about 20 scenarios, three model tiers.
6. Pair the paper with a worked Atlas walkthrough, and give Atlas concrete financial and operational detail.

## 8. Atlas Industries and the experiment

Detail is in `atlas_context.md`. In short:

- **Atlas:** a synthetic offshore drilling company used as an executable research environment.
- **Design:** one company in three operating models, with the same assets, customers, suppliers, transactions and business events.
  - Atlas A, traditional: fragmented context, implicit judgment, manual coordination.
  - Atlas B, digitally mature: connected systems, documented processes, established controls. This is the fair baseline.
  - Atlas C, machine-operable: structured context, explicit authority, executable capabilities.
- **Method:** inject identical events (supplier bankruptcy, rig equipment failure, customer contract change, commodity price fall, new capital expenditure policy), measure the response with the same model, then repeat across models.
- **Earlier 2x2 design:** lower versus frontier model, basic versus advanced harness; three workflows (emergency procurement, preventive maintenance scheduling, invoice exception resolution); about 100 scenarios, 4 conditions, 5 runs each, 2,000 runs.
- **Related article:** Josh (@joshcons0), "How to Conduct an AI Discovery Across a $350M Enterprise" (X article, 4 Dec 2026), built on a hypothetical distributor, Northfield Distribution. It is illustrative and runs no experiment. It supports the premise and the hypothetical-company device; the experiment remains the open contribution. Five ideas taken from it are listed in `atlas_context.md`.

## 9. Open items

- Confirm CoworkerBench, Era by Eon and ORGWorld at the source.
- Decide whether to proceed with the restructured manuscript and the pilot.
- The author designs all three Atlas variants and the scoring, so the result risks being baked in. Outside scenario-writing and scoring are the main mitigations.
- Consider reusing Era or TheAgentCompany infrastructure instead of building everything.

## 10. Working preferences

- Analogies help when a concept is new.
- No preaching or judging; give an objective, data-driven assessment, and stay positive.
- Do not restate goals or past conversations unless asked.
- Do not shut down an idea straight away, and do not nag.

## 11. Practical notes for research

- Page fetching by sub-agents failed; `curl -A "Mozilla/5.0"` worked.
- X posts can be read through `https://api.fxtwitter.com/<user>/status/<id>`.
- Chart palette used: blue #257de0, orange #f47230, aqua #00b894 (dark mode: #338ced, #e76624, #00a888).

## 12. Companion files

| File | Contents |
|---|---|
| `atlas_context.md` | Atlas Industries design, Northfield ideas, prior-art table, reading list |
| `brief_for_chandhu.md` | Superseded brief on the class of 2023–24 |
| `sample/index.html` | Enterprise Calendar sample tool (placeholder data) |
| `data/all_cases_v2.json` | 73 verified initiatives |
| `data/components_v2.csv` | One row per coded part (294) |
| `data/brownfield_v2.json`, `digital_native_v2.json`, `frontier_labs_v2.json` | Verified cases by group |
| `data/prior_art.md` | Prior-art notes with quotes |
| `data/data_audit.md` | Public data sources for the three clocks |
| `data/*.json`, `all_cases.csv` (v1) | First pass, built from search snippets only; superseded |
