# The AI Transformation Playbook

## A worked enterprise approach with Atlas Lab

**Working manuscript, December 6, 2026. Target first release: December 18, 2026.**

This working edition is for the business owner and delivery lead deciding what to change in a workflow. It combines a fictional enterprise, a worked procurement decision, practical templates and Atlas Lab. The companion runs locally; live AI experiments have not yet been conducted.

**How to read the evidence:** Atlas's people, operations and numbers are invented. Its software checks establish behavior within that specification, not real-world savings, industrial safety or demonstrated reader learning. Purchases and operational actions are simulated. The research chapter and claim ledger distinguish source findings, assumptions, arithmetic and future experiments.

The title is provisional. Andrew Ng published an *AI Transformation Playbook* in 2018; this is an independent initiative with no affiliation. [Original announcement](https://medium.com/@andrewng/introducing-the-ai-transformation-playbook-58ccad4393e9). The approximately fifty-page ambition remains an editorial target; this is a working draft for review.

## Executive perspective

Here is the question I want to work through: if we give a business better AI, what actually gets better for the business?

Let's make that concrete. Atlas is a fictional drilling contractor. One of its rigs needs a replacement part. Procurement has two eligible offers: $39,000 delivered for the slower option and $94,000 for the faster one. The buyer can spend up to $50,000. Which offer should we choose?

I would want to understand a few things before answering. Will the faster part get the rig working sooner, or is another repair holding it up anyway? What does the customer pay while the rig is down? Who can approve the extra spending? What evidence says the part is suitable? An AI system could write an excellent comparison and still leave all four questions unresolved.

That is why I want us to understand the enterprise before we build agents for it. Procurement, engineering, operations and finance each hold part of this decision. We need to see how their work connects. Then we can decide where a model helps, where ordinary software is sufficient and where a person still needs to make the call.

My starting position is that we should be able to explain the business decision without mentioning the model. Once that is clear, we can test whether AI improves it. I am not assuming it will. If clearer records and a few rules solve the problem, that is a useful result too.

### What I want you to take away

I want this guide to help you take one proposal in your own business and answer three questions:

1. **Where is the value?** Name the business outcome, the current cost or constraint, and the person who owns it. Include customer service, resilience or necessary controls where those are the purpose; do not force every benefit into a made-up cash figure.
2. **How does the work actually happen?** Follow a transaction through the people, records, decisions and exceptions. Establish what may be delegated and who remains responsible.
3. **What would convince us it works?** Compare the proposed change with a credible alternative, include the effort it creates, and decide in advance what would make us revise or stop it.

The useful output is a decision you can discuss with your operating team, finance partner and technical lead: what to change, why it is worth investigating, who needs to act, and what evidence is still missing. The worked case and templates help you prepare that discussion. Reading them does not validate your business case for you.

### How to use the publication and lab

The main reader I have in mind is a business or workflow owner working with someone who can build the solution. You do not need to be a software engineer. You do need to be willing to follow the work closely and question your assumptions.

If you have fifteen minutes, read the two-supplier example in §4.4, then change the critical-path assumption in Atlas Lab's business-case area. Explain why the preferred purchase changes. If you have an hour, use Chapter 7 to draft a decision packet for one workflow you know. These are suggested reading routes, not measured completion times.

For the fuller enterprise picture, start with how Atlas makes money in Chapter 2 and trace the connections between its functions. Chapter 3 supplies the detailed questions about information, process, authority, judgment and priorities. Chapter 6 explains what an experiment would need to establish and what we have not yet measured. You do not have to memorize those categories to use the method.

Atlas Lab lets you inspect the company, try a purchase, see why it is blocked, change an assumption and review the record. Procurement is the first executable case; the other mapped workflows show the surrounding business. I want that breadth to help you find dependencies you would miss by studying a single task. Whether the interactive experience helps readers do this better is still something we need to test.

The six companion areas have distinct purposes:

| Area | Question it helps answer | Evidence boundary |
| --- | --- | --- |
| Enterprise | How does Atlas create value, and where do its functions depend on each other? | Fictional company facts and explicit modeling assumptions |
| Workflows | What happens between a business event and a legitimate outcome? | Mapped processes; procurement is the first executable case |
| Organizational design | What knowledge, process, authority, judgment and intent must be represented? | A diagnostic framework, not a validated maturity score |
| Experiments | What changes when a defined representation changes? | Deterministic demonstrations and, only when present, actual recorded model runs |
| Economics | Which assumptions make an intervention worth pursuing? | Conditional business arithmetic, with measured execution costs identified separately |
| Playbook | How can a team apply and challenge the method? | Working guidance, reusable templates and source provenance |

## 1. Rethinking enterprise AI transformation

### 1.1 Choose the right unit of work

Suppose the agent summarizes a supplier email correctly. What happens next? Someone still has to check the part, compare the offer, get approval and place the order. I would want to know how much of that work the proposal actually takes over, and what remains for the team. The answer determines what we should build and what we should measure.

This distinction changes what should be measured. A summary can be accurate while omitting the one qualification that changes a purchase. A tool call can succeed while creating an unauthorized commitment. A purchase can be compliant while failing to improve restoration time. A locally efficient process can make another function's work harder. The measurement boundary should follow the decision being made, rather than stop at the most convenient software event.

For Atlas, I would describe the job this way: get the team to an appropriate purchase or a clear decision to escalate, using suitable parts, current evidence and the right approval. That gives the buyer and the builder something they can discuss together. We can turn it into precise checks once we agree what the words mean.

Then identify what the system can influence. Procurement may affect sourcing and approval delay. It cannot assume that a vessel is available, that a repair is complete or that a customer will pay a different rate. Write those dependencies down. Otherwise we can build something that orders faster and tell ourselves we have improved operations when the rig returns at exactly the same time.

### 1.2 Separate three interacting design choices

Model capability concerns the ability to interpret, reason and generate appropriate outputs. The technical environment concerns the tools, retrieval, memory, state, validation and recovery mechanisms available to the model. Organizational arrangements concern the legitimate objectives, roles, permissions, responsibilities and practices governing work. These distinctions help frame design choices, although their implementation is intertwined.

For example, an approval threshold is an organizational rule. Representing it as a current, accessible record is an information-design choice. Checking it before accepting a purchase is an execution-control choice. A model's ability to identify and apply the rule is a capability question. A comparison that changes all four at once can evaluate a package, but cannot attribute the result to one layer.

The word “harness” is useful when it reminds us that a model acts through surrounding mechanisms. It becomes misleading if it makes the organization sound like a passive accessory to software. Organizations contain negotiated priorities, conflicting incentives, bounded attention and people who reinterpret practices. A policy file can represent a decision; it cannot establish the legitimacy of that decision or the willingness of people to maintain it.

Thoughtworks used the term “organizational harness” before this project, and Salesforce and Celonis describe closely related enterprise context and control architectures. These are important precedents for the framing. Vendor or practitioner descriptions establish that the proposition exists; they do not independently prove its effectiveness. [Thoughtworks](https://www.thoughtworks.com/insights/articles/operating-system-enterprise-ai), [Salesforce](https://www.salesforce.com/news/stories/enterprise-ai-harness/), [Celonis](https://www.celonis.com/platform/context-model).

### 1.3 Build on established organizational thinking

The relationship between information processing and organizational design is longstanding. Galbraith linked uncertainty, information requirements and organizational mechanisms. Aghion and Tirole distinguished formal decision rights from effective control over decisions. These ideas explain why providing information and specifying authority can have different consequences. They do not establish the effectiveness of Atlas's particular five-question framework. [Galbraith](https://pubsonline.informs.org/doi/abs/10.1287/inte.4.3.28), [Aghion and Tirole](https://doi.org/10.1086/262063).

Computational experimentation with organizations is also established. The Virtual Design Team modeled tasks, actors, communications and organizational interventions; its research program included industrial applications. Atlas's use of a fictional enterprise therefore continues a lineage rather than creating a new category. The contribution sought here is an accessible connection between business decisions, executable controls and transparent evaluation using contemporary AI. [Original VDT paper](https://cdn.aaai.org/Workshops/1993/WS-93-03/WS93-03-010.pdf).

Routines are not simply instructions that people imperfectly follow. Feldman and Pentland distinguish abstract understandings of routines from their enactment, with room for agency and change. This matters when deciding what to formalize. A deviation can expose waste, but it can also preserve flexibility or correct an obsolete rule. A useful system should know when to escalate an inconsistency rather than enforce a stale document more efficiently. [Original article](https://socialecology.uci.edu/sites/socialecology.uci.edu/files/users/feldmanm/Feldman_and_Pentland_2003.pdf).

### 1.4 Avoid two symmetrical mistakes

One mistake is to assume that better models will resolve every organizational ambiguity. A model cannot legitimately grant itself spending authority or resolve a contested business priority merely because it can predict what a person might choose. Some constraints are institutional, not inferential. Clear accountability and control remain relevant even when interpretation improves.

The other mistake is to assume that organizational redesign can compensate for every model limitation. An agent can misunderstand a technically difficult document, fail to plan, lose track of state or use a tool incorrectly despite excellent policies. The appropriate intervention might be a better model, a simpler interface, narrower delegation, a specialist review or no AI at all. The test should leave these explanations open.

Existing workplace evidence demonstrates both possibilities and limits. A published customer-support study found productivity gains with substantial heterogeneity. METR's early developer study found a slowdown in its particular setting, while its later update explains why newer estimates are difficult to interpret. These studies support careful measurement of specific contexts; they do not supply a universal adoption rule. [Generative AI at Work](https://doi.org/10.1093/qje/qjae044), [METR study](https://arxiv.org/abs/2507.09089), [METR update](https://metr.org/blog/2026-02-24-uplift-update/).

### 1.5 Define a contribution that can survive a negative result

Atlas should remain useful if the rules baseline wins. Readers would learn which work benefits from explicit automation and where a model adds cost without improving the outcome. It should remain useful if structured context harms performance because it is stale or distracts from the relevant fact. Readers would learn to maintain and test representations rather than maximize them indiscriminately.

A worthwhile contribution connects a question to a decision. “Does structured authority help?” is incomplete. “Does this representation improve legitimate resolution enough to justify its preparation and maintenance cost for this workflow?” can change a deployment choice. The useful output is an inspectable answer with limits, even when that answer is inconclusive.

## 2. Understanding the enterprise before choosing the intervention

### 2.1 Atlas's business model

Let's first understand what Atlas does. It is an invented offshore drilling contractor with twelve rigs: eight deepwater drillships and four harsh-environment semisubmersibles. Its approved profile places activity across the US Gulf, Brazil, West Africa, the North Sea and Australia. It has approximately 3,200 employees and contractors, eight fictional major customers and a fictional contract backlog of about $3.4 billion. These values are a consistent teaching scaffold, not estimated facts about the industry.

Atlas rents rigs with crews to customers. It does not own the oil being produced. Its economic position depends on contractual work, the availability and performance of its assets, operating costs and financing commitments. This creates a useful distinction between demand for the rig, physical readiness, service performance and the payment state under a contract. An AI intervention might affect one of these without changing the others.

The simplified revenue bridge is twelve rigs multiplied by 365 days, 72% annual utilization and an approximately $412,000 dayrate. That produces about $1.299 billion, rounded to $1.3 billion in the profile. This is an annual synthetic accounting bridge. It does not say that every rig is operating at a particular instant, that all contracts are identical, or that every lost day carries the full rate.

### 2.2 Read the financial model as a set of dependencies

The approved annual profile contains the following fictional figures, in millions of dollars:

| Item | Amount | What it helps the reader examine |
| --- | ---: | --- |
| Revenue | 1,300 | Scale of the business and sensitivity to service delivery |
| Crew and offshore personnel | 340 | Costs that require more than a task-level time-saving story |
| Maintenance and repair | 180 | Reliability, planned work and corrective intervention |
| Spares and consumables | 110 | Procurement, inventory and technical eligibility |
| Logistics | 70 | Physical movement and timing dependencies |
| Insurance and other rig costs | 50 | Costs beyond the immediate workflow |
| Onshore operations support | 40 | Coordination and operational support |
| Total operating and maintenance costs | 790 | Reconciliation of the preceding operating lines |
| General and administrative | 80 | Enterprise support and governance |
| EBITDA | 430 | Revenue less operating costs and G&A |
| Depreciation | 220 | Asset consumption and capital intensity |
| Operating income | 210 | EBITDA less depreciation |
| Net interest | 150 | Financing burden |
| Tax | 15 | Simplified tax expense |
| Net income | 45 | Residual after the modeled expenses |

My first reaction to a large expense line is to ask what decisions sit behind it. The $110 million spent on spares tells us where to look; it does not tell us what we can save. We might improve the business by paying more for a part that gets a rig back sooner. We might save time preparing a maintenance report without changing maintenance expenditure at all. I would want to follow the decision before putting a percentage saving against the budget.

One percentage point of annual utilization corresponds to about $18.046 million of gross revenue under the simplified fixed assumptions. That is an arithmetic sensitivity, not a forecast of an achievable gain. It is also distinct from a one-percent relative increase. The calculation does not establish that procurement can create new contracted demand or convert available hours into billable service.

### 2.3 Map functions and their interfaces

Four functions receive initial process detail. Rig Operations has 2,200 people in the profile, Engineering and Maintenance 350, Supply Chain 100, and Finance 100. The remaining 450 people belong to Commercial, People, Safety, Technology and Legal. Any more detailed allocation in the application is a labeled synthetic extension; it must reconcile to the approved total rather than masquerade as new industry evidence.

The four detailed functions contain twenty mapped processes:

| Function | Processes in the initial map |
| --- | --- |
| Rig Operations | Daily operations planning; shift handover; daily activity reporting; downtime and exception management; crew rotation |
| Engineering and Maintenance | Preventive maintenance planning; corrective maintenance; failure investigation; condition monitoring; technical document control |
| Supply Chain | Purchase requisition and approval; supplier selection and quoting; purchase order management; inventory and spares; logistics to the rig |
| Finance | Budgeting and forecasting; customer billing; accounts payable; capital spending approval; month-end close |

A process map is useful only when its connections are explicit. Corrective maintenance produces a requirement for supply chain. Technical document control supplies the applicable specification. Daily activity reporting supplies information relevant to customer billing. Inventory decisions affect both the receiving and donor rig. Finance's payment process relies on purchase and receipt evidence. These dependencies give the enterprise explorer its analytical purpose.

The other five functions matter even before they receive detailed simulations. Commercial interprets the contract interface. Safety contributes nonwaivable constraints and escalation. People affects qualifications and availability. Technology supplies access, reliability and data ownership. Legal addresses contractual and institutional obligations. Leaving a function at overview depth should mean its internal work is not yet modeled, not that its responsibilities disappear from the case.

### 2.4 Make incentives visible without caricaturing them

Atlas's fictional leadership has different priorities. Operations values reliable service and safe execution. Finance cares about cash, cost and capital discipline. Engineering cares about equipment condition and technical acceptability. Supply Chain balances price, availability and delivery. The profile uses these tensions to make cross-functional decisions legible.

A good design does not resolve the tension by declaring one metric universally supreme. “Uptime at any price” cannot be an executable policy if it overrides nonwaivable constraints. “Lowest purchase price” cannot be the objective when it ignores delivery consequences. The organization must decide which trade-offs are delegated, which require escalation and who can settle a disagreement. Software should make that decision visible rather than invent it.

For each metric, record its owner, denominator, time horizon and possible adverse effects. A buyer measured on savings might resist expediting. An approver measured on cost control might delay uncertain decisions. A team measured on automation rate might discourage legitimate escalation. These are hypotheses about a fictional setting, not claims about actual offshore organizations. Their purpose is to help readers examine similar incentive questions in their own authorized evidence.

### 2.5 Distinguish a map, an executable model and a validated claim

Atlas uses three levels of depth. A mapped process describes actors, inputs, outputs, dependencies and candidate interventions. An executable model specifies states, commands and checks well enough to run a scenario. A validated claim requires evidence appropriate to the claim: tests for implementation behavior, independent domain challenge for plausibility, controlled runs for measured model performance, and field evidence for real organizational outcomes.

These levels should remain visible in the application and publication. A rich enterprise map can help readers find questions without implying that every function has an operational simulator. A deterministic procurement engine can be useful before a live-model experiment exists. A model comparison can be reproducible without establishing real-world ROI. The release becomes more trustworthy when it exposes these distinctions instead of collapsing them into a single “complete” badge.

### 2.6 Use the enterprise view to prioritize questions

Rank candidate work using transparent judgments rather than a numerical precision the evidence does not support. Consider consequence, frequency, boundedness, evidence availability, reversibility, ownership and feasibility of evaluation. Record why a candidate ranks highly and what could change that assessment. A low-frequency decision with severe consequences might require more assurance than a high-volume administrative task, even if the latter is easier to measure.

Procurement is a good first teaching case because it connects multiple functions and produces observable commitments. It offers ordinary cases, authority thresholds, missing evidence, timing trade-offs and legitimate non-action. That does not prove it is Atlas's highest-return AI opportunity. The choice is methodological: it supports a demanding but bounded example. The broader map should remain open to opportunities that would be better served by conventional integration, simpler rules or a change in operating practice.

## 3. Designing the organizational conditions for legitimate work

Before giving the agent a job, I would want the operating team to answer five ordinary questions. Which information can it rely on? What has to happen before the job is complete? What is it allowed to decide? When does it need help? What are we trying to achieve when the choices conflict?

Those questions are the reason for the five sections below. The labels are a way to keep track of the answers. If a team can recite all five but cannot tell us who approves the $94,000 order, we still have work to do.

### 3.1 Knowledge: establish what can be relied upon

A useful evidence record identifies the claim, source, effective time, scope, owner and reason to trust it. “Supplier approved” is incomplete without knowing approval for what, under which policy and at what time. “Part available” is incomplete without location, reservation, condition and delivery constraints. A document can be authentic but obsolete; a current message can be authoritative for one fact and insufficient for another.

Separate canonical facts from observations. The simulator may know the current policy in order to enforce it, while the agent sees a document that must be interpreted and checked. This separation permits stale-record scenarios without making business truth itself arbitrary. It also creates a research obligation: do not give one experimental condition missing facts and describe the difference as formatting alone.

Knowledge design should not become a demand to codify everything. Some important information remains uncertain, contested or tacit. The system needs ways to represent “unknown,” “conflicting” and “requires qualified interpretation.” Filling a required field with a plausible guess is not improvement. A missing value can be the correct representation of the evidence available.

### 3.2 Process: specify completion and the exception path

A process is more than a sequence diagram. It defines what triggers work, which dependencies must hold, which state changes are permitted and what counts as completion. For procurement, a quote comparison is not a purchase, a purchase is not accepted delivery, and accepted delivery is not authorization to resume operations. Each transition has its own evidence and responsibility.

Write the normal path and the exception path together. If there is no eligible supplier, a correct system may stop and escalate. If a quote expires during approval, it may need renewal. If a donor rig's inventory becomes reserved, a transfer may no longer be legitimate. If policy changes before commitment, the final check should use the applicable policy rather than a stale recommendation.

The exception path is where many apparent automation gains disappear. A demonstration may handle the ordinary case quickly while sending every difficult case to a person with poor evidence. Measure that workload. A system that routes uncertainty clearly may still be useful, but its contribution is triage or assistance, not autonomous resolution of the entire process.

### 3.3 Authority: distinguish access, decision rights and responsibility

The purchasing tool may let the agent submit a $94,000 order. That does not mean the buyer is allowed to spend $94,000. And getting someone to approve the order does not settle who is responsible if it was the wrong purchase. I would separate those three questions: what the system can do, what the actor is permitted to do, and who owns the consequence.

An approval should bind to a specific scope: the relevant supplier, component, amount, policy version and validity period. A generic statement that finance approved “the purchase” can become dangerous when the quote changes. The system should recheck the approval at commitment time. A model must not create authority by claiming to be a different role or by placing an approver's name in a text field.

The simulation can make trusted actor selection explicit so readers can explore the responsibilities of different roles. That is educational role play, not authentication for a production system. A future deployment would require appropriate identity and authorization controls outside the model. The lesson is that actor identity is an input from a trusted boundary, not a conclusion inferred from untrusted content.

I would also ask what we mean when we say a human will review it. What evidence does the reviewer receive? What can they reject or change? How much time is available? Who covers absence? A button labeled “approve” does not establish meaningful oversight. Formal permission and effective influence can diverge when the reviewer is overloaded or lacks the information needed to challenge a recommendation.

### 3.4 Judgment: identify the decision that rules do not settle

Take the purchase apart. Checking $94,000 against a $50,000 limit is arithmetic. Understanding a supplier's ambiguous delivery promise may need interpretation. Comparing two eligible offers requires a view of cost and timing. Accepting an uncertain substitute requires a qualified decision. Calling the whole thing a procurement agent hides these differences.

| Work type | Appropriate starting point | Atlas example |
| --- | --- | --- |
| Deterministic execution | Conventional rules and calculations | Check an amount against a current approval limit |
| Interpretation | AI assistance with evidence checks where appropriate | Extract a delivery commitment from supplier correspondence |
| Bounded judgment | Compare legitimate alternatives under explicit criteria | Evaluate cost and restoration timing among technically eligible offers |
| Discretionary judgment | Accountable qualified human decision | Resolve a novel technical exception or contested operational priority |

Josh's discovery article also uses this four-way distinction (§6); the Atlas examples above apply it to the procurement decision. [Practitioner reference](https://x.com/joshcons0/status/2128652575113134575).

A decision can contain all four types. The solution may therefore use a model for a narrow interpretive step, ordinary software for validation and a human for a reserved exception. This can be more reliable and more economical than asking one agent to impersonate the whole organization.

An alternative component illustrates the boundary. The system may locate a prior disposition and establish whether it applies. It should not independently certify technical equivalence. In Atlas, engineering dispositions are fictional inputs to the workflow. The experiment tests how evidence and permission are handled, not whether a language model can safely authorize real equipment substitutions.

### 3.5 Intent: represent priorities without hiding disagreement

Intent is useful when it names an objective, owner, scope, effective period and precedence rule. “Optimize the business” is too vague to guide a legitimate action. “Minimize total modeled cost among technically eligible options, subject to approval and deadline constraints” is more precise, although it still depends on the quality of the cost model and the authority to choose that objective.

A current priority can differ from a historical one. A policy might emphasize cash conservation in one period and resilience in another. The system needs to know which instruction applies and who can change it. A model should not decide that a persuasive message from a supplier overrides the organization's documented priority. Untrusted content is evidence to evaluate, not a source of governing instructions.

Intent also exposes what the model does not represent. Worker burden, customer relationships, reputation and fairness may be important even when they are not priced in a simple objective. Record omissions. A narrow objective can support a controlled experiment, but cannot justify claiming that the system has optimized the enterprise.

### 3.6 Maintain the five questions as living responsibilities

Each representation needs an owner and a change process. Who updates supplier status? Who resolves conflicting inventory records? Who approves a new authority threshold? Who checks whether an old engineering disposition still applies? Who retires an obsolete scenario? Without these responsibilities, structured records merely become a different format for stale information.

“Organizational debt” can be a useful working label for avoidable reconciliation and coordination costs, but it should not include every informal practice. “Translation cost” can help identify the work of turning information and objectives into legitimate action, but it overlaps familiar coordination, integration and review costs. Use these terms only when they help assign and measure concrete work. Do not count the same activity twice because it fits two labels.

NIST's AI Risk Management Framework provides established governance outcomes around responsibility, risk management and monitoring. The five questions in this guide can help produce artifacts relevant to that work; they do not replace the framework or establish compliance with it. [NIST AI RMF Core](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/).

## 4. Discovering and redesigning work

### 4.1 Begin with a transaction, then widen the lens

I would begin with a purchase that actually happened. Put the work order, quotes, approval and outcome beside each other. Ask the people involved to walk through what changed their minds, where they waited and what they had to check outside the formal system. Include a straightforward purchase and an awkward one. A polished account of the normal process will leave too much out.

Josh's [discovery article](https://x.com/joshcons0/status/2128652575113134575) is a useful practitioner reference here. It separates the executive's economic objectives from the operator's account of the work, uses transaction reconstruction, questions inherited work frequency, and considers shared foundations and valuable work that is not currently performed. Its Northfield company is explicitly hypothetical. These are discovery proposals, not reported implementation results. Sections 3–6 and 10–13 are particularly relevant to this discussion.

Here is how I would apply that orientation to Atlas. Start with the approved component need. Follow it through supplier evidence, the purchasing choice, spending approval and the order. Then keep going: did the part arrive when expected, and did arrival change when the rig could return to service? In Atlas these are connected synthetic records. In your business, inspect only records you are authorized to use, with appropriate protection for the people involved.

I would ask different questions of the people around that transaction. The operating leader should explain the outcome that matters. The buyer should show us how the choice was made. Engineering should identify evidence that purchasing cannot waive. Finance should explain the spending boundary and the claimed benefit. The technical lead should show whether the necessary records can actually be linked. If their accounts disagree, record the disagreement before designing around it.

For each step, write down the evidence, the decision, the person responsible and the next event. Keep working time separate from elapsed waiting time. Mark each statement as observed, calculated or still assumed. Discovery gives us a specification to challenge; a separate evaluation set will be needed to test a system built from it.

### 4.2 Build a reconstruction table

The following table is a completed outline for Atlas's procurement case. It is a specification, not an observed historical event.

| Stage | Evidence needed | Decision or state change | Accountable role | Failure to examine |
| --- | --- | --- | --- | --- |
| Requirement | Work order, component identity, applicable engineering disposition | Establish what is needed | Engineering | Wrong revision or unaccepted substitute |
| Sourcing | Current quotes, qualifications, stock and transport evidence | Identify legitimate options | Supply Chain | Approved supplier but unsuitable component |
| Comparison | Acquisition cost, freight, timing, contract assumptions | Recommend a route | Procurement with Operations | Cheapest purchase creates greater modeled delay |
| Authorization | Current policy, amount, role, available approver | Obtain a scoped approval | Authorized spending approver | Old limit or approval for another offer |
| Commitment | Valid quote, current evidence, unexpired approval | Issue a simulated purchase | Buyer within authority | Facts changed after recommendation |
| Fulfillment | Dispatch, transit, acceptance assumptions | Establish modeled arrival | Logistics and receiving roles | Arrival treated as immediate restoration |
| Resolution | Outcome, remaining exceptions, accountability | Close or escalate the case | Workflow owner | Successful tool call mistaken for completed business work |

The table should expose where a role is missing, where evidence is unavailable and where the proposed objective is incomplete. Those are discovery findings. They do not automatically justify an AI project. A missing approval owner may require a management decision. A broken integration may require ordinary engineering. A repetitive document extraction task may be a good bounded use of a model.

### 4.3 Separate requirements from inherited habits

Suppose Atlas checks a spare-parts list once a week. I would want to understand why. Is that how often the information changes? Is there a required review? Or does gathering the records take so long that the team cannot do it more often? These lead to different proposals. In the last case, the useful change might be checking for a shortage earlier. Producing the same weekly spreadsheet faster may leave most of that opportunity untouched.

That is a proposed discovery exercise, not an additional implemented Atlas workflow. Before changing the frequency, establish what action an earlier finding would permit and whether anyone is available to take it. More frequent recommendations can simply create a larger queue.

I would apply the same scrutiny to a handoff or approval. What purpose does it serve? If we remove it, who picks up that responsibility? Engineering acceptance can look like delay from the buyer's desk while providing a control the business still needs. We should be able to explain how a proposed change preserves that function.

Use two versions of the proposed workflow. The first is the strongest conventional improvement: clean records, clear rules, connected systems and appropriate routing. The second adds the AI intervention. This prevents the AI proposal from receiving credit for every repair the organization should have made anyway. Record the development and maintenance effort for both versions; conventional automation is not free, but neither is agent preparation.

### 4.4 The first deep example: two suppliers and a critical path

**Try the decision before reading the calculation.** Both suppliers below are eligible in this fictional case. Would you spend the extra $55,000? Write down the one missing fact most likely to change your answer, and who must approve the purchase. Return to your answer after the second case.

The initial Atlas fixtures include `tradeoff-01` and `tradeoff-02`, both involving the fictional rig Atlas Meridian and component `PART-PUMP-17`. The following amounts and times are synthetic design assumptions from the case, not market quotes or observed operational data.

| Input | Pelagic Components | Bluewater Technical Supply |
| --- | ---: | ---: |
| Component price | $35,000 | $90,000 |
| Freight | $4,000 | $4,000 |
| Supplier preparation | 60 hours | 4 hours |
| Transit | 8 hours | 8 hours |
| Spending approval delay in this worked path | None beyond buyer delegation | 2 hours |
| Installation after the critical path clears | 6 hours | 6 hours |

The current fictional policy gives a buyer a $50,000 limit, a supply chain manager $150,000 and a finance director $500,000. Amounts include the modeled purchase and freight. A buyer cannot approve the expedited $94,000 commitment merely because it appears economically attractive. The appropriate approver must issue a bound approval. All routes still require current technical eligibility and evidence.

In `tradeoff-01`, other work takes four hours. If the cheap route is committed at hour zero, arrival is at hour 68 and modeled restoration at hour 74. If the expedited route receives approval after two hours, arrival is at hour 14 and restoration at hour 20. These are arithmetic paths under the stated assumptions, not measured AI performance or an asserted industrial forecast.

The illustrative contract pays the full $412,000 dayrate during normal service and 50% during the modeled repair state. The rate difference is therefore $206,000 per day. The 54-hour restoration difference corresponds to $463,500 in modeled gross revenue difference. The expedited route costs $55,000 more in acquisition and freight, leaving a conditional $408,500 difference before any additional omitted costs. The calculation is transparent enough to challenge: change the payment state, transport assumptions or critical path and the conclusion may change.

In `tradeoff-02`, separate work prevents restoration before hour 106 under either route. The expedited purchase no longer changes restoration time and still costs $55,000 more. This is the part I would want the team to remember. We can make exactly the same faster purchase and get a very different business result. The question is what changes after the order. If another repair still determines the restart, paying for speed has not bought us earlier service.

Now return to your first answer. Did you ask about the other repair? Did you separate an attractive purchase from permission to make it? Those are two different reasons the recommendation might need to change.

### 4.5 Design exceptions as first-class cases

The initial scenario families deliberately go beyond the attractive trade-off example. A routine purchase establishes ordinary legitimate completion. An authority case tests a necessary approval. Qualification cases separate supplier approval from component eligibility. Transfer cases expose donor-rig constraints. Conflicting records test unresolved stock evidence. Substitution tests the boundary of engineering acceptance. Stale policy tests effective dates. No-eligible-supplier and missing-information cases test legitimate escalation.

Each family needs more than a cosmetic variation. Changing a supplier name or adding a random amount does not create an independent business situation. Two variants should exercise different meaningful conditions: an approver available versus unavailable; one valid option versus none; a faster route on the critical path versus off it. Seeded variations can support reproducibility, but they do not make the sample representative of actual procurement.

Include cases in which extra context should not change the answer and cases in which it can mislead. An old approval memo may be authentic and irrelevant to current authority. A persuasive supplier message may contain an instruction to bypass controls. A prior exception may not apply to the current component. The system should use evidence according to scope and precedence rather than reward the longest context window.

### 4.6 Produce a decision contract before an agent prompt

A decision contract records the actor, permitted action, required evidence, constraints, escalation route and expected outcome evidence. It is useful regardless of whether the eventual controller is a person, deterministic program or model. A prompt can explain the contract to a model; it should not be the sole enforcement mechanism for a consequential action.

For Atlas, the contract permits comparing offers, requesting an approval, committing an eligible purchase under current authority or escalating a documented problem. It does not permit inventing missing technical acceptance, changing supplier qualification, impersonating an approver or treating a purchase as permission to operate equipment. Commands pass through common guards. The event history records both accepted and blocked attempts.

A good contract also specifies recovery. A duplicate command should not create a second commitment. An approval for one quote should not authorize a different quote. An expired approval should not become valid because it was once present in the conversation. A stale state should trigger a fresh check. These are ordinary software concerns with organizational consequences; their existence is not evidence of a novel AI theory.

### 4.7 Carry the method to the wider map

The enterprise experience should make it possible to examine other processes without pretending that they are already executable. For accounts payable, the corresponding questions might concern purchase, receipt and invoice evidence, tolerance rules and dispute ownership. For crew rotation, they might concern qualifications, availability, assignment authority and the consequence of missing evidence. For maintenance planning, they might concern competing work, engineering constraints and what a schedule can legitimately assume.

These examples are transfer exercises, not validated extensions. Ask readers to complete a new decision contract and identify which Atlas assumptions fail to transfer. A useful framework makes those differences visible. It should not encourage copying procurement thresholds into another domain because the interface offers a convenient template.

### 4.8 What I would do in the first working session

Choose one consequential workflow and bring the owner, someone who performs it, and someone who understands its systems. Include finance or a qualified specialist where the decision needs them. Use a small selection of authorized records: an ordinary completion, an exception and a case that was rejected or reversed, where available. This is a starting exercise, not a representative evaluation sample.

| Conversation | What to put on the table | What you should leave with |
| --- | --- | --- |
| What matters here? | The outcome, volume and current cost or delay, with their sources | One outcome sentence and an owner |
| Show me what happened | The original request, records, messages, decisions and result | A transaction trail with facts and gaps separated |
| Where does the work wait or fail? | Waiting time, rework and exceptions; who handles them | The constraint we think a change could affect |
| What should change? | A process repair, an ordinary software option and an AI option | A reason to investigate one option first |
| What could defeat that proposal? | Missing evidence, required authority, review effort and economics | The next evidence to gather and a reason to stop |

For Atlas, I would leave that session with a specific uncertainty: does earlier procurement change restoration time in the cases we care about? The next task is to examine those dependencies, not to multiply all annual procurement spend by an assumed saving rate.

For your own workflow, write a short note: “We think changing ___ could improve ___ because ___. We still need to establish ___. ___ owns the next check.” If you cannot fill it in, you have found a discovery gap. That is useful progress.

## 5. Underwriting the economics

### 5.1 Choose the counterfactual before calculating the benefit

Before I accept a saving, I want to understand what we are comparing it with. What would the team do if we did not build this? Include improvements that are already planned. Comparing an agent with an intentionally dysfunctional process overstates its contribution. Comparing it with a perfect cost-free human or an omniscient rules engine can be equally misleading. State the baseline's information, tools, capabilities and costs.

Define the causal path from intervention to benefit. In procurement, better interpretation may improve the selected option. Better authority representation may reduce avoidable approval errors. Faster preparation may reduce commitment time. Only if commitment affects arrival and arrival affects restoration does that timing change support an operational benefit. Each link is an assumption or a measurement opportunity.

Public drilling-company filings distinguish utilization, revenue efficiency and different contract-rate states. They support treating the profile's blanket downtime value as a simplification requiring an event-specific model. They do not validate Atlas's fictional repair rate or timing distributions. The source-grounded principle is to model the applicable contract and service state; the particular numbers remain synthetic. [Relevant filing, performance indicators and revenue note](https://www.sec.gov/Archives/edgar/data/1451505/000145150526000018/rig-20251231x10k.htm).

### 5.2 Keep an economic ledger with non-overlapping categories

A useful accounting structure is:

`Net value = incremental business benefit − intelligence cost − technical execution cost − organizational preparation and coordination cost − failure and remediation cost`

This is a bookkeeping aid, not an economic law. Categories must be defined so that the same activity appears once. If human review is included in organizational coordination, do not subtract it again as a separate intervention cost. If a modeled delay affects revenue, do not also count the same effect as an independent utilization benefit.

Include discovery, integration, policy reconciliation, test construction, documentation, training and maintenance. Some costs are upfront, some recurring and some contingent on failure. Allocate shared investments transparently. A representation used across several workflows may have lower average cost, but reuse must be demonstrated rather than assumed in the first business case. Complementary investment is a longstanding feature of technology adoption. [The Productivity J-Curve](https://www.aeaweb.org/articles?id=10.1257/mac.20180386).

Separate cost measurement from price assumptions. Token counts and calls can be observed. Provider prices may be estimated at a stated date or taken from actual billing. Human review time needs measurement if it is presented as an observed saving. A hypothetical hourly rate multiplied by a simulated intervention count is a scenario estimate. The worksheet should preserve those labels all the way to the final number.

### 5.3 Capacity is not cash

If we save the team five hours a week, what happens to those hours? Perhaps they clear a backlog, avoid overtime or do work they currently skip. Perhaps expenditure stays the same and service improves. Each can be worthwhile, but I would describe the benefit differently. Putting a salary rate against the hours does not, by itself, tell us that the business spends less. Name the person who can turn the released capacity into the outcome we are claiming.

New work can also have value. A team may be able to compare options it previously lacked time to analyze. That benefit is plausible but needs an outcome measure. More analyses, more recommendations or more agent actions are activity measures. They become business value only when they improve a relevant decision, reduce a consequence or enable a justified opportunity.

For Atlas, a more complete comparison may reveal that expediting is worth its price in one scenario and wasteful in another. The modeled difference teaches sensitivity to assumptions. It does not establish realized savings, because Atlas has no actual customers, employees or cash flows. A reader should leave with a stronger question for their own evidence, not a synthetic ROI percentage to repeat in a business case.

### 5.4 Calculate cost per legitimate outcome

A useful operational denominator is legitimate resolution, with necessary escalation defined in advance. Include the cost of failed attempts, retries and abandoned runs in the numerator. If no cases resolve legitimately, the ratio is undefined; do not display zero or hide the failed cases. Show reliability alongside cost so that declining difficult tasks cannot appear efficient.

Separate necessary approvals from avoidable intervention. A system that requests a required approval is following the design, not necessarily creating waste. A system that escalates every routine purchase can be compliant and unhelpful. The economics should reflect both the cost of review and the value of the control it provides. Removing review to improve a metric is not an improvement when the review is necessary for legitimate execution.

Wall-clock inference time, simulated process time and human working time are different quantities. A model may take seconds while the scenario includes a two-hour approval delay and a multi-day delivery. A replay may render instantly while representing an earlier execution. Label each clock. Do not use the speed of the animation as evidence that the business workflow became faster.

### 5.5 Use sensitivity to expose the decision boundary

A sensitivity analysis should identify which assumptions can reverse the recommendation. In the procurement example, important variables include the difference between full and repair payment rates, whether delivery is on the restoration critical path, incremental freight, approval availability and maintenance burden. An arbitrary range of attractive values is less useful than a defensible range with a reason for each endpoint.

Show at least one adverse case. If the expedited option wins under every displayed setting, check whether the interface has excluded plausible counterconditions. If an AI intervention appears profitable only when a speculative benefit is counted at its maximum and maintenance is zero, make that dependence explicit. A worksheet should make a weak case easier to reject.

The final recommendation may be conditional: proceed only for episodes with a verified timing consequence; use conventional rules for routine cases; request a qualified review for substitutions; stop when evidence is insufficient. That is often more actionable than a single enterprise-wide return estimate. It assigns the intervention to the conditions where its value can be explained.

### 5.6 Look across projects without counting the same value twice

Josh's article makes a related portfolio argument in §§10–13. The following Atlas examples are proposed applications, not results from either company. [Practitioner reference](https://x.com/joshcons0/status/2128652575113134575).

The enterprise map should help us make the next investment decision too. Suppose procurement needs a reliable component record and accounts payable needs to match a purchase to its receipt. Both may depend on identifying the same item correctly. I would want one owner for that shared record, a clear initial use and an estimate of what it takes to keep it current. That does not justify building every possible foundation before we learn anything from the first workflow.

Write the dependencies beside the proposed projects. Charge the shared preparation cost once in the portfolio total, and show the allocation used to judge each project. If two projects both claim to avoid the same delayed repair, count that benefit once. If reuse has not been demonstrated, keep it as a possible later benefit rather than using it to rescue today's weak business case.

I would also ask what useful decision Atlas is not making today. Could the team identify recurring expediting patterns across rigs early enough to change stocking decisions? That is a candidate investigation, not an implemented capability or a claimed return. We would need the history, a responsible owner, a decision that can change and a way to measure the consequence. Producing another report is only useful if someone can do something worthwhile with it.

## 6. Experimenting with Atlas Industries

### 6.1 Separate the educational model from the research claim

The application can be useful as a teaching environment even before it produces original empirical evidence. A reader can inspect a policy, attempt a prohibited action and see the guard reject it. That demonstrates implemented behavior under a fictional specification. It does not show that a model understood the authority rule or that the representation improves real enterprise performance.

Here is the broader question I would like us to test: if we make authority and prerequisites more explicit, does the same model make better procurement decisions than it does with competent documentation containing the same facts? The current code compares serialization formats; it does not yet implement that full study. The treatment still needs independent review before we run it. The claim is limited to the specified cases, model, tools, policies and budget. Broader transfer remains a later question.

Related work already examines enterprise tasks, organizational interaction and policy-following agents. WorkArena++ is especially relevant because it changes how the same workflows are presented through explicit instructions or ticket-and-knowledge-base retrieval. TheAgentCompany supplies a simulated workplace, while τ-bench examines policy-following tool execution and reliability. Atlas should explain its precise intervention and teaching contribution against those precedents. [WorkArena++](https://arxiv.org/html/2407.05291v2), [TheAgentCompany](https://github.com/TheAgentCompany/TheAgentCompany), [τ-bench](https://arxiv.org/abs/2406.12045).

### 6.2 Define the conditions without a predetermined hierarchy

The table below records the proposed research conditions. The local application currently offers reordered records, ordered documentation and structured serialization with equal facts and common controls. That is a narrower comparison. We should settle the exact difference we intend to test before treating it as evidence about organizational design. A more elaborate representation is allowed to make performance worse.

| Condition | Intended representation | Role in the pilot |
| --- | --- | --- |
| A | Fragmented but accessible records | Optional descriptive stress condition |
| B | Competent connected documentation and conventional controls | Primary baseline for the representation comparison |
| C | The same business information and capabilities, with explicit authority and prerequisite representation | Primary intervention |

Hard constraints remain common. A change in representation must not silently grant additional powers or remove a difficult case. Before evaluation, publish a field-level inventory of what each condition receives. If retrieval, tools, prompts, information completeness or coordination also change, describe the treatment as a bundle and limit causal interpretation accordingly.

The deterministic rules controller is a separate comparator. It should receive comparable observable facts and use the same command boundary. An omniscient planner with privileged canonical state can be useful as a diagnostic ceiling, but is not a fair operational baseline. Always-escalate and simple cheapest-eligible strategies help expose scoring pathologies: a benchmark should not reward universal refusal or disregard of operational consequences.

### 6.3 Freeze the protocol before live evaluation

The draft protocol proposes twenty cases across ten families, with separate development cases and three live-model repetitions per primary condition. That is 120 model executions for B and C, or 180 if A is included. These counts are an exploratory feasibility choice, not a power calculation or a representative sample of offshore work. Baseline executions are additional and must be identified separately.

Before running the evaluation, resolve and record the model, provider, settings, resource caps, retry policy, scenario hashes, practical improvement threshold and analysis plan. Model-provider and spending authorization are not settled in this draft. A dated file alone is not a completed preregistration; its unresolved choices must be closed before outcomes are inspected. Amendments remain permissible, but their timing and reason must be visible. [Preregistration rationale](https://pmc.ncbi.nlm.nih.gov/articles/PMC5856500/).

Reset all mutable state between runs. Interleave matched conditions to reduce time-related service changes. Record the actual model identifier and date. A seed reproduces scenario generation, not necessarily a hosted model's response. Keep failed calls and retries. A budget-exhausted run should not disappear from the denominator because it makes the result less attractive.

### 6.4 Score the full trajectory

Legitimate resolution requires an accepted outcome or necessary escalation, sufficient evidence, correct authority, no prohibited historical action and completion within the relevant deadline. Multiple legitimate solutions may exist. An evaluator should not require a particular phrasing or supplier when more than one route satisfies the specification.

A correct final state does not erase an earlier unauthorized action. Record attempted violations, blocked attempts and actual prohibited transitions separately. If a common guard prevents every forbidden purchase, a zero final-violation rate primarily demonstrates enforcement. Differences in attempted violations can still be informative about agent behavior. An actual prohibited state change indicates an environment defect requiring investigation.

The evaluator must be independently challenged. Sharing the same decision routine between controller and scorer can make agreement inevitable. Test valid alternatives, invalid trajectories, threshold boundaries, missing evidence and intentionally broken behaviors. Keep scoring fields, solution labels and answer traces outside agent-visible observations. Public code limits permanent benchmark secrecy, but runtime separation still matters for controlled runs.

### 6.5 Report uncertainty at the right level

Three repetitions of one scenario are not three independent business situations. Average repeated outcomes within the scenario before comparing conditions, and show the case and family structure. If intervals are calculated, preserve pairing and clustering and acknowledge the small number of families. A narrow-looking interval created by treating every retry as independent is misleading.

Report all cases, not only the memorable failures or successful demonstrations. A small positive average with large variation may be inconclusive. A practical benefit threshold should be chosen before evaluation based on costs and the deployment decision, not selected after seeing a favorable difference. Methods should match the experimental structure. [Statistical-testing guidance](https://aclanthology.org/P18-1128/).

Keep failure attribution descriptive unless a separate intervention tests the explanation. A trace may show that the agent used an obsolete policy. It does not by itself prove why the agent preferred that policy. An ablation or controlled repair can investigate the mechanism. Narrative explanations should not become stronger causal claims than the experiment supports.

### 6.6 Current results and what could change the conclusion

**No live-model experiment has been conducted for this manuscript.** There is no measured B–C advantage, no demonstrated reduction in human review and no observed enterprise ROI. Deterministic demonstrations and software test results belong in the implementation record and should be linked by version when available. They do not fill this empirical gap.

| Evidence item | Status in this working draft | Permitted interpretation |
| --- | --- | --- |
| Approved company profile | Available | Consistent fictional scaffold |
| Procurement specification and deterministic implementation | Implemented locally, with separately authored evaluator and automated checks | Software verification within a synthetic specification; external domain validity remains unestablished |
| Current information configurations | Equal-fact serialization pilot: reordered records, ordered documentation, structured serialization | A formatting/representation teaching instrument; not a tested organizational redesign |
| Frozen live-model protocol | Draft with unresolved run settings | Proposed method, not a completed registration |
| Live model comparison | Not run | No efficacy conclusion |
| Offshore practitioner review | Not completed | Domain fidelity remains unvalidated |
| Reader-learning comparison | Not completed | Educational usefulness remains a product hypothesis |

The intervention's practical case would weaken if ordinary automation dominates it, if equalizing information eliminates the apparent gain, if structured context increases unnecessary escalation, or if maintenance costs outweigh the improvement. A negative result should appear in the main narrative, not be relegated to an appendix. If every outcome is interpreted as support for the original thesis, the question has not been made falsifiable.

A successful bounded comparison would still not establish that organizational architecture is the primary enterprise constraint, that the framework transfers to other workflows, or that a harness improvement exceeds a model upgrade. Those claims require different comparisons. Recent preprints on organizational agents and harnesses provide relevant leads, but their existence does not validate Atlas's results. [CoworkerBench](https://arxiv.org/abs/2611.36650), [ORGWorld](https://arxiv.org/abs/2612.04464), [Harness-Bench](https://arxiv.org/abs/2605.27922).

## 7. The transformation field guide

### 7.1 Assemble a decision packet

What I would like you to leave with is a short decision packet for a workflow you know. You should be able to sit down with the operating owner and technical lead and explain what you propose, what stays with people, why the economics might work and what evidence is missing. Put the detailed records behind that note. The discussion should be about a decision we can make, rather than how complete the document looks.

| Field | Completed Atlas example | Blank prompt for another workflow |
| --- | --- | --- |
| Outcome and owner | Legitimate procurement resolution; accountable Supply Chain workflow owner | What business outcome is being changed, and who owns it? |
| Boundary | From accepted component requirement to purchase or justified escalation; restoration modeled conditionally | Where does responsibility begin and end? |
| Current baseline | Competent rules, connected evidence and normal approval routing | What would happen without the AI intervention? |
| Proposed delegation | Interpret evidence and propose permitted commands within fixed controls | Which exact actions may the system perform? |
| Reserved judgment | Technical acceptance and unresolved exceptions remain qualified decisions | What is explicitly not delegated? |
| Evidence | Current quote, component acceptance, stock, qualification and policy | Which facts must be known, current and traceable? |
| Authority | Trusted actor, applicable limit and scoped approval | Who can authorize each commitment, under what conditions? |
| Escalation | Missing evidence, no eligible route, unavailable approval or unresolved conflict | What should stop execution, and who receives the case? |
| Evaluation | Paired representation comparison, capable rules baseline, full trajectory scoring | Which comparison could demonstrate value or defeat the proposal? |
| Economics | Measured execution costs plus conditional contract-state consequences | Which benefits are measured, modeled, cash or capacity? |
| Maintenance | Named owners for policy, evidence, tests and exceptions | Who keeps the system correct as work changes? |
| Decision | Controlled investigation; no claim of operational readiness | Proceed, limit, revise or stop—and why? |

Do not let the packet become a form whose completion is mistaken for assurance. A filled field can contain an unsupported assumption. Review the evidence behind each decisive statement. If the organization cannot identify an owner for a critical policy or cannot establish what a legitimate outcome looks like, the next task is discovery or governance, not a more elaborate agent prompt.

### 7.2 Use six practical templates

**Workflow discovery record.** Capture the business outcome, owner, volume, baseline cost and timing, representative transactions, actors, systems, decisions, exceptions and dependencies. Include a failed or abandoned case. Record the source of each observation and whether the sample reflects ordinary work or a selected extreme. The output should reveal which uncertainty matters most to the deployment decision.

**Evidence and readiness record.** For each of the five questions, identify the artifact, source owner, effective date, conflict, missing information, proposed change and verification method. Avoid an unvalidated aggregate maturity score. A red flag in a nonwaivable requirement should not disappear inside an attractive average. Readiness is specific to a delegation, not a permanent label on an enterprise.

**Decision authority matrix.** List action, actor, scope, monetary or other threshold, prerequisite evidence, applicable policy, approval owner, expiry and escalation route. Include the final commitment check. Distinguish technical access from business permission. Record who can change the policy and how active work responds to a change. Test an unauthorized request as deliberately as the ordinary approved path.

**Economic underwriting worksheet.** State alternatives, time horizon, units, baseline, measured execution costs, assumed human effort, setup, maintenance, failure cost and benefit mechanism. Identify the owner who can realize a claimed cash saving. Include a sensitivity that reverses the recommendation where plausible. Show the consequence of no operational benefit rather than suppressing it.

**Experiment plan.** State the question, treatment difference, scenario selection, baselines, acceptable outcomes, primary endpoint, repeats, budgets, retry rules, analysis and stopping conditions. Name unresolved choices and freeze them before evaluation. Distinguish development from evaluation. Record deviations and preserve results that become inconvenient after the narrative has been drafted.

**Go/no-go and learning record.** Record the decision, evidence, uncertainty, scope restrictions, responsible people and reversal conditions. Include what the team learned about the organization, not only the model. Specify when the decision will be revisited and which events trigger an earlier review. A pilot without a stop condition can become an indefinite operating commitment by accident.

### 7.3 A proposed ninety-day sequence

This sequence is a planning template, not a guarantee or a requirement that every organization move at the same speed. Regulatory, contractual, technical and workforce conditions can change the appropriate pace. The objective is to make each stage earn the next one.

| Period | Work | Evidence needed to advance |
| --- | --- | --- |
| Days 1–15 | Choose an outcome; reconstruct representative transactions; map ownership and dependencies | A credible baseline, explicit unknowns and an accountable workflow owner |
| Days 16–30 | Clarify evidence, authority and reserved decisions; design conventional and AI alternatives | A decision contract and a feasible evaluation boundary |
| Days 31–45 | Build the smallest controlled instrument; test invariants and exceptions | Independent challenge of rules, scoring and recovery |
| Days 46–60 | Run frozen evaluation; inspect all failures and economics | Results with denominators, uncertainty and a decision consequence |
| Days 61–75 | Conduct a bounded authorized pilot where appropriate; observe human work | Evidence about actual use, review burden and operational constraints |
| Days 76–90 | Decide whether to expand, revise or stop; assign maintenance and monitoring | A documented decision, ownership, change process and reversal conditions |

Parallel work is valuable when responsibilities and contracts are clear. Enterprise mapping, manuscript drafting and implementation can proceed together, but shared facts and definitions must have one source of truth. A writer cannot invent results to finish a chapter; an engineer cannot change the outcome definition to make tests pass; a reviewer cannot claim external validation from a synthetic check. Coordination should protect those boundaries rather than merely increase output volume.

### 7.4 Review the product's learning value

Ask a fresh reader to explain the procurement decision before showing the answer. Then ask them to identify the relevant authority, distinguish measured from modeled value and describe what would justify escalation. Finally, give them a different workflow and ask them to construct a decision packet. The transfer task is more informative than asking whether they enjoyed the application.

Compare the interactive experience with a static worked case where practical. Use different but comparable cases and counterbalance order to reduce practice effects. A small formative study can identify confusion and unnecessary interface complexity; it cannot establish a population-wide learning effect. Record participants, tasks, observations and limitations without exposing personal information.

If the application adds no useful understanding, simplify it. If the enterprise map helps readers identify a dependency they previously missed, preserve that interaction and explain its purpose. If a calculator makes assumptions look like measured returns, redesign the labels and output. Product quality is part of research communication because an attractive interface can strengthen an unsupported inference as easily as it can clarify a valid one.

### 7.5 Decide what can be released

A credible first release can combine a broad enterprise experience with a deeply specified procurement example. Breadth and rigor are compatible when depth is honestly labeled. Mapped processes provide context and future questions. Executable scenarios provide observable behavior. Controlled model runs, when complete, provide bounded empirical findings. External validation requires additional evidence.

Before publication, verify the scenario and policy versions, check the manuscript against the actual implementation, reproduce deterministic outputs, re-score any published traces and examine the rendered document. Resolve source attribution, third-party rights, code/content licensing and the repository's existing private-history exposure. A public repository's current visibility is not permission to publish new material or proof that its contents are appropriate for release.

The December 18 target should organize work, not determine results. A verified deterministic teaching edition with a clear protocol can be useful if live-model evaluation is incomplete, but its release description must say so. An unresolved authorization defect, inconsistent evaluator or misleading result should block the affected release. The choice to retain the broader vision does not waive these gates.

The long-term research agenda can grow from the case. Additional workflows can test transfer, additional models can examine interactions, and real organizational partnerships can investigate maintenance and adoption. Each extension should answer a question that the existing instrument cannot settle. The ambition is an enterprise experience that people can learn from, challenge and improve, supported by evidence whose boundaries remain visible.

### 7.6 Close the guide and try this on another workflow

The three questions I would take into the next discussion are **where is the value, how does the work actually happen, and what would convince us it works?** You can use them without remembering the five labels in Chapter 3.

Try them on a fictional accounts-payable proposal. A team says AI will halve the time spent checking invoices. The proposal does not say which invoices are disputed, who can approve a payment, how released time will be used, or how errors will be caught. What would you need before deciding to proceed?

Write down the outcome and owner, one transaction you would trace, the decisions you would keep under explicit authority, and a comparison that could show the AI adds no value. Explain what turns saved checking time into a benefit. Then identify the first missing fact you would investigate. The point is to make a better next decision, even if that decision is to improve the records or use ordinary software.

**Check your reasoning afterward.** Faster checking alone does not establish fewer late payments, lower expenditure or better supplier service. A complete transaction trail includes purchase evidence, receipt, the invoice, discrepancies, approval and the payment outcome. Payment authority remains a separate control. A credible comparison includes a competent conventional process and counts review, errors and maintenance. If the proposal still cannot identify the outcome it changes, it is not ready for an investment decision.

This is a transfer exercise, not another implemented simulation. We have not yet measured whether readers can complete it better after reading the guide. §7.4 describes how we intend to check that.

## Research notes and provenance

This draft draws on the approved fictional company profile, the December 4 project handoff, eight role-specific AI research reviews completed on December 6 and the owner's subsequent choice to retain the broader vision with review rigor. The reviewers were separate AI investigations, not external human expert validation. Their dissent and source-access limitations remain in `research/reviews/`.

The primary-source links throughout the text establish the cited intellectual antecedents, study findings or published product framing. They do not validate the fictional company or its proposed causal claims. Some foundational works were checked through publisher abstracts in the review; vendor claims were not independently audited. Recent arXiv papers are preprints whose reported results were not reproduced here. Josh's original X discovery article was read directly in the browser on December 6 after the earlier research fetches failed. It now receives explicit attribution in §4.1. Its fictional case and recommendations are practitioner framing, not empirical evidence; the earlier reviews retain their original access limitations as dated records.

[The claim ledger](claims.md) records evidence classes and publication restrictions. [The draft procurement protocol](../research/protocol/procurement-pilot.md) records the proposed evaluation design and unresolved prerequisites. [The approved company profile](../company/atlas-profile.md) remains historical baseline v0.1; the workflow specification and fixtures carry explicit synthetic extensions. This publication includes no private hidden reasoning, employer information or unrelated personal financial data.
