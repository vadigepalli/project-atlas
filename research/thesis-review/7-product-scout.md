## Open-source scout report: a replay lab for one simulated company

**Verdict up front:** the planned replay lab is a demo. The smallest shape that is useful without reading the paper is a pip-installable harness with a documented scenario format (shape B below), with the replay site as its front door. All pages were read on 2026-12-04. Star and fork counts are what the GitHub page showed that day. Commit dates, dependents counts and citation counts were not visible on any page, so I report none. Items marked UNVERIFIED were seen only in search results.

### 1. Landscape

| Project | What it is | Licence | Usage signal | Relevance |
|---|---|---|---|---|
| [tau2-bench](https://github.com/sierra-research/tau2-bench) (Sierra) | Customer-service agent simulation. A domain is `policy.md`, tools, `tasks.json` and a database ([domain README](https://github.com/sierra-research/tau2-bench/blob/main/src/tau2/domains/README.md)). | MIT | 2.6k stars, 684 forks; leaderboard at taubench.com; corrected forks by other labs ([amazon-agi/tau2-bench-verified](https://github.com/amazon-agi/tau2-bench-verified), UNVERIFIED) | Closest structural template: a policy document plus deterministic end-state scoring. |
| [tau-bench](https://github.com/sierra-research/tau-bench) | The original version | MIT | 1.5k stars, 225 forks; README says its tasks are outdated | Shows the maintainers kept fixing tasks. |
| [TheAgentCompany](https://github.com/TheAgentCompany/TheAgentCompany) | Simulated software company with 175 tasks as Docker images | MIT | 831 stars, 133 forks; leaderboard | Simulated company, but heavy to run. |
| [HANDBOOK.md](https://github.com/surge-ai/handbook) (Surge AI) | Agents apply 20–124 page company handbooks; five domains, including finance and logistics | Apache-2.0 | 69 stars, 11 forks; one commit; only 3 sample tasks public, the rest by email | Nearest in topic. Vendor-run, and you cannot add your own handbook. |
| [WorkArena](https://github.com/ServiceNow/WorkArena) | Browser tasks on a ServiceNow instance | Not shown on the page | 283 stars, 41 forks; gated dataset | Tied to one vendor platform. |
| [CRMArena](https://github.com/SalesforceAIResearch/CRMArena) | CRM agent tasks on Salesforce orgs | CC BY-NC 4.0 | 158 stars, 30 forks; public GUI access withdrawn | Non-commercial; do not copy from it. |
| [AppWorld](https://github.com/StonyBrookNLP/appworld) | 9 apps, 457 APIs, about 100 simulated people | Apache-2.0; task data in encrypted bundles | 570 stars, 96 forks; `pip install appworld`; leaderboard | Good install pattern. |
| [EnterpriseOps-Gym](https://arxiv.org/abs/2603.13594) | 1,150 enterprise tasks, 512 tools | Paper CC BY-NC-SA; no code link on the page | None visible | Reports that supplying human plans raised success by 14–35 points. |
| [NovaMart](https://neurips.cc/virtual/2026/160082) | Simulated e-commerce company for extracting undocumented knowledge | Not stated; code link not confirmed | NeurIPS 2026 | Nearest in concept. |
| [DRIP-R](https://arxiv.org/abs/2605.07699) | Retail returns under ambiguous policy | Paper CC BY 4.0; no code link | EMNLP Findings | Reports that frontier models disagree on identical ambiguous cases. |
| [Inspect](https://github.com/UKGovernmentBEIS/inspect_ai) | Evaluation framework with a log viewer | MIT | 3.4k stars, 1.0k forks; [inspect_evals](https://github.com/UKGovernmentBEIS/inspect_evals) has 769 stars, 507 forks | Best candidate harness. |
| [Harbor](https://github.com/harbor-framework/harbor) | Agent evaluation harness with a [task directory format](https://docs.harborframework.com/tasks/overview) | Apache-2.0 | 7.7k stars, 2.4k forks; HANDBOOK.md runs on it | Alternative harness; container-centric. |
| [promptfoo](https://github.com/promptfoo/promptfoo) | Evaluation and red-team CLI | MIT | 28.0k stars, 2.9k forks; README says it is now part of OpenAI | Config-file tests in CI. |
| [DeepEval](https://github.com/confident-ai/deepeval) | Pytest-style LLM evaluation | Apache-2.0 | 19.9k stars, 2.3k forks | Same pattern. |
| [openai/evals](https://github.com/openai/evals) | Evaluation registry | MIT | 19.8k stars, 3.1k forks; 182 open issues, 177 open PRs; custom-code evals no longer accepted | Cautionary example. |
| [Langfuse](https://github.com/langfuse/langfuse) | Tracing and evaluation platform | MIT except `ee` folders | 38.2k stars, 4.4k forks | Possible trace viewer. |
| [Phoenix](https://github.com/Arize-ai/phoenix) | Tracing and evaluation platform | Elastic License 2.0 | 12.5k stars, 1.4k forks | Not an OSI open-source licence. |
| [OPA](https://github.com/open-policy-agent/opa) | General policy engine (Rego) | Apache-2.0 | 12.6k stars, 1.8k forks; CNCF graduated | Candidate for authority rules. |
| [Cedar](https://github.com/cedar-policy/cedar) | Authorisation language with a validator and a symbolic checker that produces counterexamples | Apache-2.0 | 1.9k stars, 203 forks | Best fit for "who may approve what". |
| [GoRules ZEN](https://github.com/gorules/zen) | Decision-table engine with JSON models and a Python binding | MIT | 2.2k stars, 240 forks; not accepting code contributions | Readable threshold tables. |
| [Camunda 7](https://github.com/camunda/camunda-bpm-platform) | BPMN/DMN engine | Apache-2.0 | 4.3k stars; archived 4 Nov 2025 | Avoid. |
| [Agent Governance Toolkit](https://github.com/microsoft/agent-governance-toolkit) (Microsoft) | Runtime policy enforcement on agent tool calls | MIT | 6.6k stars, 1.1k forks | Enforces rules; does not test their representation. |
| [NeMo Guardrails](https://github.com/NVIDIA-NeMo/Guardrails) | Programmable input, output and tool-call checks | Apache-2.0 | 7.6k stars, 928 forks | Same. |
| [P2T](https://github.com/gautamvarmadatla/Policy-Tests-P2T-for-operationalizing-AI-governance) | Policy PDF to structured rules to tests, with optional consistency checks | No licence file | 7 stars, 2 forks | Closest to a policy checker; research code. |

Not opened, so UNVERIFIED: ST-WebAgentBench, EnterpriseBench (EMNLP 2025), Policy Cards (CC0 schema per a search snippet), IBM CRAFT's licence, LangSmith-style tools. I did not find a distinct open "enterprise context layer" project worth listing.

### 2. What brings people back

1. **A format someone else can fill in.** tau2-bench documents a four-step route to register your own domain. Harbor's task is a directory with an instruction, an environment and a test script that writes a reward. HANDBOOK.md offers three sample tasks and an email address.
2. **One-command install, no gated infrastructure.** AppWorld installs from PyPI. WorkArena needs approved access to a gated dataset, and CRMArena lost public GUI access. Both have far fewer stars.
3. **A leaderboard gives labs a reason to rerun.** tau-bench, AppWorld, TheAgentCompany and CRMArena all have one. It serves model vendors, not enterprise leaders.
4. **It fits the daily loop.** promptfoo and DeepEval have the largest star counts here; both run as tests in CI against the user's own application.
5. **Visible maintenance.** Sierra versions its tasks and other labs publish corrected sets. openai/evals shows the opposite: a large backlog and a closed contribution path.

### 3. The gap

- **Representation as the variable.** I found no open tool that holds an organisation's facts and rules fixed and varies only how they are represented to the agent. The nearest are tau2-bench (one fixed policy per domain), HANDBOOK.md (thresholds changed per task, but closed authoring), NovaMart (undocumented knowledge in data engineering), and a paper that varied the wording of one rule across 86 coding tasks ([arXiv 2611.04367](https://arxiv.org/abs/2611.04367)). A taxonomy paper reports that fewer than a quarter of prominent benchmarks claim any organisational dimension ([arXiv 2611.03494](https://arxiv.org/abs/2611.03494), abstract only). Confidence: medium-high. I ran about seven searches, so absence is not proven.
- **A policy "operability" checker.** I found no maintained, licensed tool that reads a prose policy and reports what stops an agent acting on it, such as missing thresholds, undefined approvers or conflicting versions. P2T is the closest but is unlicensed research code. Cedar's analyser finds conflicts only after the rules are formal. Confidence: medium.

### 4. Three product shapes

- **A. Replay site (the plan).** A leader or engineer visits, brings nothing, and gets a concrete picture of the argument and a dollar-scored comparison. A second visit happens only when new recorded runs are added. It illustrates the paper.
- **B. Scenario pack plus harness.** An engineer brings a model or agent and an API key, optionally their own scenario in the documented format. They get dollar scores per configuration, the rule-based baseline and a trace viewer. They rerun for each new model or agent version. **This is the smallest shape useful without the paper.**
- **C. Bring-your-own-policy workbench.** A governance or operations lead plus an engineer bring their policy document and authority matrix. They get a findings list (missing thresholds, undefined roles, contradictions) and generated test cases run against an agent. They rerun on each policy revision. It fills the second gap but carries the highest validity risk: findings from a language model need a deterministic core and tested precision. Treat it as a later release.

### 5. Reuse and licence cautions

- **Harness and viewer:** build the runs as Inspect tasks (MIT). Its log viewer can be bundled as a static site ([docs](https://inspect.aisi.org.uk/eval-logs.html), which mention this only in passing). That covers much of the replay and inspect-evidence work.
- **Scenario format:** follow the tau2-bench layout (policy file, tools, tasks, database, end-state scoring) or Harbor's task directory, not a new schema.
- **Authority rules:** Cedar or OPA (both Apache-2.0) for who may approve what; ZEN decision tables (MIT) for thresholds.
- **Traces:** emit [OpenTelemetry GenAI](https://github.com/open-telemetry/semantic-conventions-genai) attributes (Apache-2.0). They moved to their own repository, and third-party posts say they are still in Development status (UNVERIFIED against the spec), so pin a version.
- **Cautions:** CRMArena is non-commercial. Phoenix is ELv2. Langfuse `ee` folders are not MIT. P2T and CRAFT show no licence. Camunda 7 is archived. AppWorld restricts plain-text redistribution of its task data.

### 6. Verdict on the replay lab

It is a demo: it will be visited once and cited. "Change a policy and rerun" is the only tool-like feature, and it stays a toy if it works only inside the fictional company with recorded runs. Shipping the harness and scenario format behind the site makes it a tool for engineers. The differentiator worth protecting is the dollar-scored simulator with a rule-based baseline and the controlled change of representation, which I did not find elsewhere.