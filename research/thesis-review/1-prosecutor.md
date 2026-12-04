# Adversarial review: "The organisation is the AI agent's harness"

Read-only; no files were written. Verification levels are stated per source in section 4. Several sources were read only as abstracts or search-result summaries, and three could not be opened at all; those are marked.

## 1 and 2. Five strongest objections, ranked, with what the author must do

### 1. The experiment is circular: the author builds the company, the three configurations, the events and the scoring rule. Damage: FATAL to H1–H3 as evidence, unless redesigned.

**Argument.** The "machine-operable" configuration is defined as the one where authority rules are explicit and queryable, and answers are "computed by rule". An agent that can query the rule that generates the answer key will score higher. That demonstrates that the simulation is internally consistent, not that organisations are harnesses. H2 (gap concentrates in authority, intent and escalation cases) follows by construction, because those are exactly the dimensions the author varied. H3 follows because packaged context means fewer tokens and tool calls.

**Evidence.**
- Kapoor et al., "AI Agents That Matter": agent benchmarks often lack adequate holdout sets, allow shortcuts and overfitting, and ignore cost. https://arxiv.org/abs/2407.01502
- Zhu et al., agentic benchmark checklist: evaluation design flaws (SWE-bench Verified's insufficient tests, tau-bench counting empty responses as success) can move measured performance by up to 100% in relative terms. https://arxiv.org/abs/2507.02825
- Bean et al.: a review of 445 LLM benchmarks found recurring patterns that undermine the validity of the claims made from them. https://arxiv.org/abs/2511.04703

**To survive.**
- Pre-register (the project rules already require this) and publish the predicted failure pattern.
- Have someone other than the configuration designer write the events and scoring, or hold out an event set written blind.
- Include cases where the explicit rule is stale, wrong or silent, so the machine-operable configuration can lose.
- Report an information-equalised control: the same facts dumped unstructured into context.
- State plainly that H1's direction is close to guaranteed, and that the interesting quantities are effect size, where it fails, and the control.

### 2. It is a relabel of context engineering, and in its testable form it is trivially true. Damage: SERIOUS.

**Argument.** Knowledge, process, authority, judgment and intent reach the agent as tokens and tool permissions. "Holding the technical harness fixed" while changing what the agent can retrieve and what it is told it may do is changing the context and tool layer. The existing definitions already cover this ground.

**Evidence.**
- Anthropic defines context engineering as "the set of strategies for curating and maintaining the optimal set of tokens (information) during LLM inference". https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
- "Harness engineering" as described in 2026 practitioner writing already includes documentation structures, constraints and guardrails. https://www.oreilly.com/radar/stop-overengineering-your-agent-harness/
- CRMArena-Pro and tau-bench already place agents in simulated businesses with policy documents, so "agent plus company policy in a simulated firm" is not new. https://arxiv.org/abs/2505.18878 and https://arxiv.org/abs/2406.12045

**To survive.**
- Give an operational criterion that separates the organisational from the technical layer: something a platform team cannot fix without a business owner making a decision (who may approve what, which priority wins).
- Show a case where perfect retrieval still fails because the organisation never decided the answer.
- If no such case can be shown, drop the claim to novelty and present the work as a synthesis.

### 3. Stronger models erode the effect; the paper may describe a transitional artefact. Damage: SERIOUS (the author's own H4 concedes it).

**Argument.** If H4 holds, the "binding constraint" claim has an expiry date, and the prescription (invest in formalising the organisation) is a multi-year programme chasing a shrinking gap.

**Evidence.**
- Sutton's "Bitter Lesson" (2019): general methods that scale with computation tend to beat hand-built domain knowledge. Primary page returned HTTP 503; I read only the Wikipedia summary. https://en.wikipedia.org/wiki/Bitter_lesson
- mini-SWE-agent README: "as LMs have become more capable, a lot of this is not needed at all to build a useful agent", with a bash-only agent claiming over 74% on SWE-bench Verified (self-reported). https://github.com/SWE-agent/mini-swe-agent
- Anthropic: "smarter models require less prescriptive engineering". Same URL as above.
- O'Reilly Radar (July 2026): "every component in a harness encodes an assumption about something the model cannot do on its own… As models improve, those assumptions expire." Same URL as above.
- Li et al.: "when resourced sufficiently, LC [long context] consistently outperforms RAG", though RAG is cheaper. https://arxiv.org/abs/2407.16833
- Wharton Prompting Science Report 2: chain-of-thought gains are small or negative for reasoning models. Figures seen only in a search summary. https://arxiv.org/abs/2506.07142
- Brynjolfsson, Li and Raymond (QJE 2025): an assistant trained on conversation data spread the practices of the best workers, a 14% average productivity gain, without anyone first formalising that knowledge. https://www.nber.org/papers/w31161

**Limit of this objection.** Authority and intent are facts about the firm, not capabilities. A stronger model cannot infer an approval limit nobody wrote down. The author should concede the knowledge and process layers to this objection and defend only authority and intent.

**To survive.**
- Test at least three capability tiers.
- Report which layers' gaps close and which do not.
- Retitle from "binding constraint" to a time-bounded claim if the gap closes.

### 4. Formalising the organisation has been tried repeatedly, and the failure was organisational. Damage: SERIOUS for the playbook's prescription; manageable for the experiment.

**Argument.** The machine-operable configuration assumes the hard part away. In a fictional firm, explicit authority rules cost nothing to write, are never stale and are never contested. In real firms, eliciting, agreeing and maintaining them is the project, and that is where earlier waves failed.

**Evidence.**
- Reengineering: "Seventy per cent of all reengineering efforts fail, according to the concept's own inventor Michael Hammer"; the causes named are inertia and "the human factor". https://www.bain.com/insights/the-users-guide-to-reengineering/
- Expert systems: the knowledge-acquisition and knowledge-update bottlenecks limited construction and maintenance. Seen only in search summaries of older literature; UNVERIFIED at source. Example: https://ojs.aaai.org/index.php/aimagazine/article/download/496/432
- RPA: the "30 to 50 percent of initial projects fail" figure attributed to EY appears only second-hand, in a vendor blog. UNVERIFIED; do not cite as fact. https://www.uipath.com/blog/rpa/why-rpa-deployments-fail
- Formalisation can make things worse. Bernstein (ASQ 2012): more observability led workers to hide practices, and a modest increase in privacy raised line performance. https://dash.harvard.edu/entities/publication/73120378-fdcc-6bd4-e053-0100007fdf3b
- Adler and Borys (ASQ 1996): formalisation helps or harms depending on whether it is enabling or coercive. https://faculty.marshall.usc.edu/Paul-Adler/research/ASQ%20copy-1.pdf

I found no good primary source on BPMN, enterprise knowledge graphs, the semantic web or "digital twin of the organisation" disappointing. That part of the brief is a gap, not a finding.

**To survive.**
- Model the cost and decay of formalisation inside the simulation: rules go stale, exceptions pile up, maintenance has a price.
- Include a scenario where rigid explicit rules give the wrong business outcome and the traditional configuration's slack wins.
- Say explicitly that the low cost of formalisation is an artefact of fiction.

### 5. The binding constraint is plausibly something else: model reliability and adoption. Damage: SERIOUS for the headline; manageable if "may become" is kept honest.

**Argument.** Even with explicit policies, documented tools and clean data, agents fail often and inconsistently. That points to the model, not the organisation. Surveys of real projects point to leadership, data and people.

**Evidence.**
- tau-bench: with policy guidelines supplied, gpt-4o-class agents succeed on under 50% of tasks, and pass^8 is under 25% in retail. https://arxiv.org/abs/2406.12045
- CRMArena-Pro: about 58% single-turn, about 35% multi-turn, near-zero inherent confidentiality awareness. https://arxiv.org/abs/2505.18878
- TheAgentCompany: best agent completes 30% of tasks. https://arxiv.org/abs/2412.14161
- Remote Labor Index: best agent automates 2.5% of real freelance projects. https://arxiv.org/abs/2510.26787
- Holistic Agent Leaderboard: higher reasoning effort reduced accuracy in the majority of runs. https://arxiv.org/abs/2510.11977
- RAND (65 interviews): root causes are leadership misunderstanding the problem, insufficient data, technology focus, infrastructure, and problems beyond current AI. https://www.rand.org/pubs/research_reports/RRA2680-1.html
- BCG: roughly 70% of implementation challenges are people and process, 10% algorithms. This partly supports the thesis, but it names change management and incentives, not machine-readability. https://bcg.com/press/24october2024-ai-adoption-in-2024-74-of-companies-struggle-to-achieve-and-scale-value
- MIT NANDA "GenAI Divide": attributes stalled pilots to tools that do not learn or retain feedback. Press coverage only; primary report not read; UNVERIFIED. https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/

**To survive.**
- Report run-to-run variance (a pass^k-style metric) inside each configuration.
- Decompose failures into "model erred despite having the rule" and "the rule was unavailable".
- If the first category dominates, say so.

## 3. The dismissal sentence

"The author built a company in which the answers are computed from explicit rules, then showed that an agent given those rules gets more answers right — which is context engineering with an org chart, proven on a firm that does not exist."

## 4. Sources

| Source | Label | What I read |
|---|---|---|
| Kapoor et al., AI Agents That Matter, arXiv 2407.01502 | preprint (search results say later published in TMLR; not confirmed on the page) | abstract page |
| Zhu et al., arXiv 2507.02825 | peer-reviewed (NeurIPS 2025 Datasets and Benchmarks, per search listing) | abstract via search summary |
| Bean et al., arXiv 2511.04703 | preprint | abstract page |
| Kapoor et al., HAL, arXiv 2510.11977 | preprint | abstract page |
| Yao et al., tau-bench, arXiv 2406.12045 | preprint | abstract page |
| Huang et al., CRMArena-Pro, arXiv 2505.18878 | preprint, vendor-affiliated (Salesforce) | search summary of abstract and conclusion |
| Xu et al., TheAgentCompany, arXiv 2412.14161 | peer-reviewed (NeurIPS 2025 poster listing) | abstract page |
| Mazeika et al., Remote Labor Index, arXiv 2510.26787 | preprint | search summary only |
| Li et al., arXiv 2407.16833 | preprint | abstract page |
| Meincke et al., arXiv 2506.07142 | technical report / preprint | search summary only; numbers not checked against the report |
| mini-SWE-agent README | practitioner; score self-reported | README |
| Anthropic context engineering post, 29 Sep 2025 | vendor blog | full post via fetch |
| O'Reilly Radar, 22 Jul 2026 | practitioner opinion | full post via fetch |
| Sutton, The Bitter Lesson (incompleteideas.net) | practitioner opinion | NOT opened (HTTP 503); Wikipedia summary only |
| Brynjolfsson, Li, Raymond, QJE 140(2) 2025 | peer-reviewed | search summary of abstracts; working-paper and published figures differ slightly |
| Bain, User's Guide to Reengineering, 1993 | practitioner opinion | page via fetch; the 70% is attributed to Hammer, not measured |
| RAND RRA2680-1, 2024 | research report (interviews) | summary page; its "80% fail" figure is second-hand, do not cite as measured |
| BCG, Where's the Value in AI, Oct 2024 | survey, vendor-reported | search summary of press release |
| Bernstein, ASQ 2012 | peer-reviewed | abstract via search summary |
| Adler and Borys, ASQ 1996 | peer-reviewed | abstract via search summary |
| MIT NANDA GenAI Divide, 2025 | survey / report | UNVERIFIED: press coverage only; coverage disagrees on what the 95% measures |
| EY RPA failure figure | vendor-reported, second-hand | UNVERIFIED |
| Expert-systems bottleneck literature | peer-reviewed (older) | UNVERIFIED at source: search summaries only |

A citation I intended for researcher degrees of freedom (Simmons et al. 2011) returned HTTP 403 and is not used.