# Prior-art and novelty scout: "the organisation as the agent's harness"

Searches were run on 4 December 2026. Nothing in the repo was edited. Verification labels: **[abs]** = arXiv abstract page read, **[full]** = full text or page read, **[partial]** = part of the full text read, **[snippet]** = search-result summary only, treat as UNVERIFIED.

**Bottom line:** the framing is taken, but the experiment appears open. "Organizational harness" is already a published term (Thoughtworks, July 2026). I found no study that holds business facts, model and tools fixed and varies the organisational representation.

## 1. Closest prior art, ranked

1. **Thoughtworks, "organizational harness" (10 Jul 2026, Squeo & Kamelman)** [full]
   - What it does: defines four layers (model, builder harness, user harness, organizational harness). The fourth is "the organizational architecture that determines which harnesses get built", plus ownership, exceptions and accountability.
   - Overlap: this is the phrase and nearly the claim.
   - Difference: its organisational harness is governance of harnesses, not the organisation's knowledge, process, authority, judgment and intent as the agent's operating conditions. Evidence is two client anecdotes, with no experiment.
   - https://www.thoughtworks.com/insights/articles/operating-system-enterprise-ai (a related Thoughtworks podcast, "Scaling the enterprise harness", was not opened).

2. **CoworkerBench (arXiv 2611.36650, 26 Nov 2026)** [partial: first ~40% of the HTML]
   - What it does: 100 tasks whose difficulty is organisational; colleagues are LLM agents with roles, authority and goals.
   - Overlap: separates technical from organisational checks inside a simulated company.
   - Difference: the organisation is fixed. The only ablations found swap the coworkers' model (no significant change in pass@1) and run one alternative agent harness.
   - Code is public under Apache-2.0: https://github.com/Mercor-Intelligence/coworker-bench. Paper: https://arxiv.org/abs/2611.36650

3. **ORGWorld (arXiv 2612.04464, 2 Dec 2026)** [most of the HTML; appendices G–N truncated]
   - What it does: 56 workday environments sharing one structure (seven departments, 15 colleagues, nine systems, a handbook).
   - Difference: environments differ in tasks and colleague scripts, not in organisational design. Ablations are isolated versus concurrent tracks and a scaffold comparison.
   - Code is "planned", not released. https://arxiv.org/abs/2612.04464

4. **Policy-representation work** (varies one of the five layers)
   - HANDBOOK.md (arXiv 2607.25398): 65 tasks, handbooks of 20–124 pages, deterministic state checks, best strict pass@1 of 36.2%. Length and format are properties of the benchmark, not a controlled factor. [secondary summary plus repo page] https://notesbylex.com/llm-agents-do-not-reliably-follow-company-policies ; https://github.com/surge-ai/handbook
   - "Analyzing and Internalizing Complex Policy Documents" (arXiv 2510.11588): policy complexity degrades τ-bench performance. [snippet] https://arxiv.org/abs/2510.11588
   - τ²-bench (arXiv 2506.07982): reported to include a workflow-policy versus original-policy ablation. [snippet only; neither the abstract nor the current README confirms it] https://arxiv.org/abs/2506.07982
   - SOP-Bench (arXiv 2506.08119) and SOPBench (arXiv 2503.08669). [snippet]
   - Policy-Invisible Violations / PhantomPolicy (arXiv 2604.12177): agents violate policy when the relevant organisational facts are not visible; a knowledge-graph enforcement layer reaches 93.0% versus 68.8% for a content-only baseline. [abs] https://arxiv.org/abs/2604.12177

5. **Authority and structure as a manipulated variable in agent teams**
   - Loop-Back Authority (arXiv 2609.14767): 43 paired products, 86 runs; flat teams beat hierarchical on utility (d = 0.42). [abs] https://arxiv.org/abs/2609.14767
   - Barkett et al. (arXiv 2508.01545): escalation of commitment was 46.2% under hierarchy and 99.2% under peer deliberation. [abs] https://arxiv.org/abs/2508.01545
   - OrgAgent (arXiv 2604.01020): company-style hierarchy versus flat multi-agent systems on reasoning tasks. [abs] https://arxiv.org/abs/2604.01020
   - Difference for all three: they vary how the agents are organised, on generic tasks. None varies how a business is represented to an agent, and none scores a business outcome.

6. **MiniCorp (arXiv 2610.05912)** [abs]
   - What it does: agents run a simulated e-commerce firm; checkpointing replays the same situation; compares runs with and without explicit long-term strategic guidance.
   - Overlap: that is an intent-layer manipulation with business outcomes, the nearest design match found.
   - Difference: one layer, and no traditional / mature / machine-operable contrast. A search summary said the guided firm did better on gross profit; I did not confirm that. https://arxiv.org/abs/2610.05912

7. **Technical-harness studies**
   - Harness-Bench (arXiv 2605.27922): 106 tasks, 5,194 trajectories. [abs]
   - Cho (arXiv 2605.26731): 432 runs; harness sensitivity is non-monotone across model tiers, with one model per tier. [abs]
   - These establish "same model, different harness, different result" for the technical layer. The planned ablation and model-tier design mirrors them one level up.

8. **Consultancy and vendor framings**
   - Bain (29 Sep 2026): the harness is a technical layer ("context, data, memory, tools, permissions, routing, orchestration, evaluation, and learning loops"), distinct from the organisation. [full] https://www.bain.com/insights/the-ai-native-enterprise-absorption-is-the-new-advantage-technology-report-2026/
   - BCG, "harness engineering" (16 Sep 2026): five components (Specs, Constitution, Control Panel, Context Hub, Quality Gates), extended to roles, accountability and escalation; client anecdotes only. [full] https://www.bcg.com/publications/2026/harness-engineering-scale-agentic-ai
   - Salesforce Futures (7 May 2026): an enterprise harness needs shared context, "authority to do it" and clear policies; no experiment. [full] https://www.salesforce.com/news/stories/not-all-agentic-harnesses-are-equal/
   - McKinsey, "agentic organization": five pillars. [snippet]

Also relevant:
- **Computational organisation theory:** a 2026 CMU IDEAS paper, "The Workflow Is Not Enough" (Mortimore), runs virtual experiments on six workflow configurations for human and synthetic workers. This is the older lineage of organisation as independent variable, without LLM agents in the part I read. [pages 1–3 only] https://www.cmu.edu/ideas-social-cybersecurity/events/ideas-conferences/2026_ideas_conference_paper__29.pdf
- **Conceptual papers:** O-I-B-A-R (arXiv 2608.29055) on externalising unwritten decision boundaries [abs]; "The Organizational Behavior of Agentic AI" (arXiv 2606.30986) [abs]; "Artificial Organisations" (arXiv 2602.13275) [abs].

## 2. Element table

| Element | Already done by | What remains new |
|---|---|---|
| Harness framing | Thoughtworks ("organizational harness"); BCG, Salesforce and Bain use adjacent senses | Only the stronger reading: the whole organisation, not a governance layer, is the harness, and that is testable. The phrase itself cannot be claimed. |
| Five layers (knowledge, process, authority, judgment, intent) | Each exists separately: policy and SOP benchmarks, authority experiments, PhantomPolicy (visibility), MiniCorp (intent), O-I-B-A-R (judgment boundaries), context-graph writing | The specific five-way decomposition with per-layer ablation in one environment. I found no identical taxonomy, but it is a synthesis. |
| Organisation as independent variable | Partly: multi-agent structure studies; single-layer manipulations; CMU virtual experiments | Same facts, events, model and tools with three organisational representations of one business. Not found. |
| Dollar-scored outcomes | Vending-Bench (net worth) [snippet]; MiniCorp; CEO-Bench and E-Commerce Bench [snippet] | Dollar scoring of a procurement decision under organisational variation. The metric itself is not new. |
| Rule-based baseline | Not found in the company benchmarks I read; E-Commerce Bench uses deterministic counterparts [snippet] | A deterministic non-AI baseline that is allowed to win appears uncommon. Weakly checked. |
| Open environment | TheAgentCompany, CoworkerBench, HANDBOOK.md, EnterpriseBench, τ-bench | An open environment where the organisation is a parameter; a procurement or drilling domain (no procurement-authority benchmark found; POLARIS and SupChain-Bench are adjacent [snippet]). |

## 3. Judgment

**Partly done; the core design appears open.** Confidence is moderate, about 70%.

- Open: holding business facts, model and technical harness fixed while varying a multi-layer organisational representation, with layer ablation across model tiers. Eight targeted searches found no such study.
- Not open: the "harness" vocabulary, single-layer effects (policy format, authority topology, strategic guidance) and the technical-harness precedent.
- The honest claim is "first to vary the organisation as a bundle and then decompose it", not "first to show organisation matters".

What I could not check:
- The last 60% of the CoworkerBench paper and ORGWorld appendices G–N.
- The Era by Eon full paper. Companies there are generated from industry, size, business model and seed [abs], so organisational properties could in principle be varied; I could not confirm whether they are.
- Paywalled analyst research (Gartner, Forrester), NeurIPS 2026 proceedings, and non-English work.
- The field is moving weekly: two of the three closest benchmarks are under ten days old.

## 4. Who must be credited

- **Thoughtworks (Squeo & Kamelman):** the term "organizational harness".
- **Böckeler / Fowler:** the "guides and sensors" harness model [snippet].
- **OpenAI (Lopopolo, Feb 2026):** popularising "harness engineering" [snippet]. A claim that Hashimoto used it earlier is unverified.
- **Bain, BCG, Salesforce Futures:** enterprise-harness framing.
- **Harness-Bench and Cho:** the same-model, different-harness method and the model-tier interaction design.
- **CoworkerBench, ORGWorld, TheAgentCompany, WorkArena:** the simulated-company genre and the technical versus organisational split.
- **HANDBOOK.md, τ-bench / τ²-bench, SOP-Bench:** policy-following evaluation.
- **PhantomPolicy:** policy-relevant state invisible to the agent.
- **MiniCorp:** paired replay with an intent manipulation.
- **Foundation Capital (Gupta & Garg, Dec 2025):** context graphs and decision traces [snippet].
- **Organisation theory:** Galbraith, Nonaka, Feldman & Pentland, Aghion & Tirole, and the computational-organisation-theory lineage (Virtual Design Team). I did not verify the Virtual Design Team primary source.

## 5. Reusable open components

Licences are as shown on each repo page today; read the LICENSE file before use.

| Component | Licence | Use |
|---|---|---|
| CoworkerBench (https://github.com/Mercor-Intelligence/coworker-bench) | Apache-2.0 | Simulated office (mail, chat, calendar, files), harness, grader |
| HANDBOOK.md (https://github.com/surge-ai/handbook) | Apache-2.0 | Agent harness, mock services, three sample tasks, deterministic state checks |
| TheAgentCompany (https://github.com/TheAgentCompany/TheAgentCompany) | MIT | Self-hosted company services; heavy |
| τ²-bench (https://github.com/sierra-research/tau2-bench) | MIT | Policy, tools and database-state evaluation pattern; closest to a deterministic-scoring template |
| EnterpriseBench (https://github.com/ast-fri/EnterpriseBench) | MIT | Synthetic enterprise data with role hierarchy and access control |
| CRMArena (https://github.com/SalesforceAIResearch/CRMArena) | CC BY-NC 4.0 | Non-commercial, depends on a hosted Salesforce org; poor fit |
| WorkArena (https://github.com/ServiceNow/WorkArena) | Not shown on page | Needs gated ServiceNow instances; poor fit |

- Policy-as-code engines (Open Policy Agent, Cedar) are candidates for the machine-operable authority layer. I did not open their licence pages (both are commonly Apache-2.0, unverified here).
- ORGWorld and Era by Eon have no released code.

Ledger-relevant corrections: C19 (Bain) can now be located at the URL above, and its "harness" is technical, so it is not the origin of the organisational sense. C15 has 13 authors, first author Yilun Yao. Relevant local files: /home/user/project-atlas/research/claim-ledger.csv and /home/user/project-atlas/private/enterprise-ai-thesis/data/prior_art.md.