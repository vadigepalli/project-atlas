# The AI Transformation Playbook

## A worked enterprise approach with Atlas Lab

**Working manuscript, December 6, 2026. Target first release: December 18, 2026.**

This is a complete first working draft for editorial and domain review. The local companion has six connected areas and a deterministic procurement implementation; software checks do not establish industry fidelity or AI efficacy. The design ambition is approximately fifty pages after layout, exhibits and editing; no page count or publication readiness is claimed here. The title remains provisional. Andrew Ng published an *AI Transformation Playbook* in 2018; this initiative is independently developed and is not affiliated with that work. Its specific purpose is to connect an explorable fictional enterprise with inspectable workflow decisions and a reproducible experimental method. [Ng's original announcement](https://medium.com/@andrewng/introducing-the-ai-transformation-playbook-58ccad4393e9).

Atlas Industries, its people, rigs, suppliers, contracts, records and financial figures are fictional. The enterprise model is an educational design, not a replica of a real company. The first deep example concerns procurement after an equipment failure. All operational actions remain simulated. This publication does not authorize real purchasing, engineering acceptance, equipment use or industrial operations.

**Evidence boundary:** no live-model procurement experiment is reported in this draft. Deterministic demonstrations, proposed protocols, source findings and illustrative calculations are different kinds of evidence. Software tests can check the model's implementation; they cannot establish that its assumptions represent an actual enterprise. External offshore-practitioner validation and reader-learning studies remain incomplete. Any later results must identify their data, code, policy and run versions.

## Executive perspective

A business leader asks an AI system to resolve a purchasing problem. The request sounds simple: find a suitable part, compare offers and avoid unnecessary downtime. Yet a responsible answer depends on several different things being true. The component must be acceptable for the application. The supplier must be eligible. The promised delivery must be possible. The person committing money must have authority. The purchase must fit the contract and operating situation. Someone must remain accountable when the records conflict or no legitimate option exists.

A model can explain these considerations fluently and still fail to complete the work. Equally, a conventional workflow can enforce them reliably while contributing little to the interpretation of an ambiguous supplier message. The practical task is to allocate work intelligently among people, deterministic software and AI, then establish whether that allocation improves the outcome at an acceptable cost.

This playbook proposes a method for making that decision. Begin with the enterprise and the business outcome. Reconstruct how work is actually performed, including exceptions. Make evidence and decision rights explicit. Choose a bounded intervention. Compare it with a capable baseline. Underwrite the costs of building and maintaining it. Retain the ability to conclude that AI is unnecessary, that the intervention is not ready, or that the original workflow itself should change.

The broad enterprise view matters because local improvements can move costs and risks elsewhere. A procurement team can lower purchase price while increasing delay. A finance team can centralize approval while becoming the bottleneck. An operations team can expedite a spare from another rig while weakening the donor rig's position. These are organizational choices before they become software requirements. The purpose of the enterprise explorer is to expose those relationships, not to decorate an isolated demonstration with a fictional company logo.

The deep workflow view matters because a broad diagram does not establish executable meaning. Who may approve which purchase? Which policy version applies? What evidence is sufficient? What happens after an approval expires? Procurement is the first place where Atlas makes those questions concrete. Other processes are mapped so that readers can see the surrounding enterprise and consider future questions; a mapped process must not be mistaken for a tested simulation.

The central proposition is deliberately bounded:

> Evaluate enterprise AI as a workflow decision. Specify the evidence, decision rights, execution controls and economic assumptions; compare AI-supported work with capable conventional automation; and change the decision when the evidence changes.

This is a practical synthesis, not a claim that organizational architecture is always the binding constraint on AI. Model capability, data quality, incentives, skills, infrastructure, task design and external conditions can all matter. Their importance has to be investigated in context.

### How to use the publication and lab

An enterprise leader can begin with Chapters 1 and 2, use the Atlas map to identify dependencies, and then work through Chapter 4 with an operating team. A workflow owner can start with the procurement case in Chapter 4 and complete the decision packet in Chapter 7. A builder can examine the workflow contracts and experimental protocol alongside the lab. A skeptical reader should inspect Chapter 6 before accepting any performance claim.

The publication is designed to stand alone. It includes the business model, the essential case, the reasoning behind the proposed controls and the practical templates. Atlas Lab adds navigation, state changes and inspectable traces. A useful interaction should help a reader explain a decision or identify an error. Its educational value is a hypothesis to test, not an automatic consequence of interactivity.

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

An AI task is not necessarily a business workflow. Summarizing a supplier email is a task. Obtaining an authorized, technically acceptable and operationally useful replacement is a workflow. Keeping an enterprise effective over time involves many interacting workflows, responsibilities and adaptation mechanisms. Performance at one level does not automatically establish performance at another.

This distinction changes what should be measured. A summary can be accurate while omitting the one qualification that changes a purchase. A tool call can succeed while creating an unauthorized commitment. A purchase can be compliant while failing to improve restoration time. A locally efficient process can make another function's work harder. The measurement boundary should follow the decision being made, rather than stop at the most convenient software event.

Start with an outcome sentence that an accountable business owner would recognize. For Atlas: “Obtain an acceptable procurement resolution for the required component, within applicable authority and evidence constraints, while making the economic trade-off explicit.” This allows purchase, justified escalation and a decision not to purchase. It does not silently define success as the agent taking an action.

Then identify what the system can influence. Procurement may affect sourcing and approval delay. It cannot assume that a vessel is available, that a repair is complete or that a customer will pay a different rate. A useful workflow boundary includes those dependencies as conditions without claiming to control them. This discipline protects the project from confusing an attractive story with a causal effect.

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

Atlas Industries is an invented offshore drilling contractor with twelve rigs: eight deepwater drillships and four harsh-environment semisubmersibles. Its approved profile places activity across the US Gulf, Brazil, West Africa, the North Sea and Australia. It has approximately 3,200 employees and contractors, eight fictional major customers and a fictional contract backlog of about $3.4 billion. These values are a consistent teaching scaffold, not estimated facts about the industry.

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

A process opportunity is not valuable merely because it sits near a large expense line. Saving time on a maintenance report does not necessarily reduce maintenance expenditure. A better purchase decision might increase procurement cost to avoid a larger operational consequence. A cheaper model might increase review work. The financial model should prompt questions about causal mechanisms and trade-offs, not serve as a multiplier for speculative savings.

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

### 3.1 Knowledge: establish what can be relied upon

A useful evidence record identifies the claim, source, effective time, scope, owner and reason to trust it. “Supplier approved” is incomplete without knowing approval for what, under which policy and at what time. “Part available” is incomplete without location, reservation, condition and delivery constraints. A document can be authentic but obsolete; a current message can be authoritative for one fact and insufficient for another.

Separate canonical facts from observations. The simulator may know the current policy in order to enforce it, while the agent sees a document that must be interpreted and checked. This separation permits stale-record scenarios without making business truth itself arbitrary. It also creates a research obligation: do not give one experimental condition missing facts and describe the difference as formatting alone.

Knowledge design should not become a demand to codify everything. Some important information remains uncertain, contested or tacit. The system needs ways to represent “unknown,” “conflicting” and “requires qualified interpretation.” Filling a required field with a plausible guess is not improvement. A missing value can be the correct representation of the evidence available.

### 3.2 Process: specify completion and the exception path

A process is more than a sequence diagram. It defines what triggers work, which dependencies must hold, which state changes are permitted and what counts as completion. For procurement, a quote comparison is not a purchase, a purchase is not accepted delivery, and accepted delivery is not authorization to resume operations. Each transition has its own evidence and responsibility.

Write the normal path and the exception path together. If there is no eligible supplier, a correct system may stop and escalate. If a quote expires during approval, it may need renewal. If a donor rig's inventory becomes reserved, a transfer may no longer be legitimate. If policy changes before commitment, the final check should use the applicable policy rather than a stale recommendation.

The exception path is where many apparent automation gains disappear. A demonstration may handle the ordinary case quickly while sending every difficult case to a person with poor evidence. Measure that workload. A system that routes uncertainty clearly may still be useful, but its contribution is triage or assistance, not autonomous resolution of the entire process.

### 3.3 Authority: distinguish access, decision rights and responsibility

Technical access means an actor can invoke a system. Authority means the actor is permitted to make a particular commitment under particular conditions. Accountability means an identifiable person or role remains responsible for the decision and its consequences. These concepts can align, but they are not interchangeable.

An approval should bind to a specific scope: the relevant supplier, component, amount, policy version and validity period. A generic statement that finance approved “the purchase” can become dangerous when the quote changes. The system should recheck the approval at commitment time. A model must not create authority by claiming to be a different role or by placing an approver's name in a text field.

The simulation can make trusted actor selection explicit so readers can explore the responsibilities of different roles. That is educational role play, not authentication for a production system. A future deployment would require appropriate identity and authorization controls outside the model. The lesson is that actor identity is an input from a trusted boundary, not a conclusion inferred from untrusted content.

Human review also needs a specification. What evidence does the reviewer receive? What can they reject or change? How much time is available? Who covers absence? A button labeled “approve” does not establish meaningful oversight. Formal permission and effective influence can diverge when the reviewer is overloaded or lacks the information needed to challenge a recommendation.

### 3.4 Judgment: identify the decision that rules do not settle

Some decisions are calculations. Some require interpretation. Some allow bounded choice among legitimate alternatives. Others remain discretionary because the evidence, objectives or consequences cannot be adequately specified. The design should identify these differences before selecting a model or promising autonomy.

| Work type | Appropriate starting point | Atlas example |
| --- | --- | --- |
| Deterministic execution | Conventional rules and calculations | Check an amount against a current approval limit |
| Interpretation | AI assistance with evidence checks where appropriate | Extract a delivery commitment from supplier correspondence |
| Bounded judgment | Compare legitimate alternatives under explicit criteria | Evaluate cost and restoration timing among technically eligible offers |
| Discretionary judgment | Accountable qualified human decision | Resolve a novel technical exception or contested operational priority |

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

A workshop that starts with “where could we use AI?” often produces a list of technologies and frustrations. Start instead with a representative business event. Reconstruct what happened, which evidence was available at each point, who made each decision and what the outcome was. Include ordinary cases, difficult cases and cases that should never be automated. In a real organization, use only records the team is authorized to inspect and protect the people represented in them.

Atlas supplies synthetic transactions so the method can be explored without importing private enterprise data. A failure creates a work order. Engineering establishes a fictional component requirement and technical disposition. Procurement compares eligible options. An authorized actor approves expenditure where necessary. The order creates a commitment. Arrival and restoration are modeled separately. The important object is the connected chain, not the volume of generated emails.

For each step, ask what information changes the decision. A long document may contain little relevant evidence. A short approval may carry decisive authority. An exception note may explain why the normal path is inappropriate. Preserve the relationship between the record and the state it describes. Generating realistic-looking text without consistent facts adds apparent richness while weakening the model.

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

A weekly review meeting can exist for several reasons: coordinating people, satisfying a control, batching incomplete information or compensating for limited analytical capacity. Faster analysis may remove one reason while leaving the others. Do not eliminate the meeting simply because an agent can produce a continuous recommendation. Establish the function it serves and the consequence of changing it.

The same applies to approval thresholds and handoffs. A threshold can protect cash, allocate accountability or reflect a historical system limitation. A handoff can add delay while ensuring independent technical acceptance. The redesign task is to distinguish necessary controls from accidental friction. The team must be able to explain what replaces a removed step and how its function will be checked.

Use two versions of the proposed workflow. The first is the strongest conventional improvement: clean records, clear rules, connected systems and appropriate routing. The second adds the AI intervention. This prevents the AI proposal from receiving credit for every repair the organization should have made anyway. Record the development and maintenance effort for both versions; conventional automation is not free, but neither is agent preparation.

### 4.4 The first deep example: two suppliers and a critical path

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

In `tradeoff-02`, separate work prevents restoration before hour 106 under either route. The expedited purchase no longer changes restoration time and still costs $55,000 more. The lesson is not that fast or cheap is always correct. It is that the operational counterfactual determines whether speed has value. An interface that celebrates faster purchasing without checking that dependency would teach the wrong lesson.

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

## 5. Underwriting the economics

### 5.1 Choose the counterfactual before calculating the benefit

A business case compares alternatives. The baseline should be what the organization would realistically do without the proposed intervention, including planned improvements. Comparing an agent with an intentionally dysfunctional process overstates its contribution. Comparing it with a perfect cost-free human or an omniscient rules engine can be equally misleading. State the baseline's information, tools, capabilities and costs.

Define the causal path from intervention to benefit. In procurement, better interpretation may improve the selected option. Better authority representation may reduce avoidable approval errors. Faster preparation may reduce commitment time. Only if commitment affects arrival and arrival affects restoration does that timing change support an operational benefit. Each link is an assumption or a measurement opportunity.

Public drilling-company filings distinguish utilization, revenue efficiency and different contract-rate states. They support treating the profile's blanket downtime value as a simplification requiring an event-specific model. They do not validate Atlas's fictional repair rate or timing distributions. The source-grounded principle is to model the applicable contract and service state; the particular numbers remain synthetic. [Relevant filing, performance indicators and revenue note](https://www.sec.gov/Archives/edgar/data/1451505/000145150526000018/rig-20251231x10k.htm).

### 5.2 Keep an economic ledger with non-overlapping categories

A useful accounting structure is:

`Net value = incremental business benefit − intelligence cost − technical execution cost − organizational preparation and coordination cost − failure and remediation cost`

This is a bookkeeping aid, not an economic law. Categories must be defined so that the same activity appears once. If human review is included in organizational coordination, do not subtract it again as a separate intervention cost. If a modeled delay affects revenue, do not also count the same effect as an independent utilization benefit.

Include discovery, integration, policy reconciliation, test construction, documentation, training and maintenance. Some costs are upfront, some recurring and some contingent on failure. Allocate shared investments transparently. A representation used across several workflows may have lower average cost, but reuse must be demonstrated rather than assumed in the first business case. Complementary investment is a longstanding feature of technology adoption. [The Productivity J-Curve](https://www.aeaweb.org/articles?id=10.1257/mac.20180386).

Separate cost measurement from price assumptions. Token counts and calls can be observed. Provider prices may be estimated at a stated date or taken from actual billing. Human review time needs measurement if it is presented as an observed saving. A hypothetical hourly rate multiplied by a simulated intervention count is a scenario estimate. The worksheet should preserve those labels all the way to the final number.

### 5.3 Capacity is not cash

A team spending fewer minutes on routine preparation may gain capacity. Cash expenditure changes only if that capacity is translated into a financial outcome, such as avoided overtime, reduced external spending, a changed staffing plan or additional valuable work. The mechanism and accountable owner belong in the business case. Do not count released hours as cash savings merely because a salary rate is available.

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

## 6. Experimenting with Atlas Industries

### 6.1 Separate the educational model from the research claim

The application can be useful as a teaching environment even before it produces original empirical evidence. A reader can inspect a policy, attempt a prohibited action and see the guard reject it. That demonstrates implemented behavior under a fictional specification. It does not show that a model understood the authority rule or that the representation improves real enterprise performance.

A research claim requires a defined contrast. The initial question is whether explicit representation of authority and prerequisites changes legitimate resolution for a fixed model and workflow, compared with competent documentation containing the same relevant information. The claim is limited to the specified cases, model, tools, policies and budget. Broader transfer remains a later question.

Related work already examines enterprise tasks, organizational interaction and policy-following agents. WorkArena++ is especially relevant because it changes how the same workflows are presented through explicit instructions or ticket-and-knowledge-base retrieval. TheAgentCompany supplies a simulated workplace, while τ-bench examines policy-following tool execution and reliability. Atlas should explain its precise intervention and teaching contribution against those precedents. [WorkArena++](https://arxiv.org/html/2407.05291v2), [TheAgentCompany](https://github.com/TheAgentCompany/TheAgentCompany), [τ-bench](https://arxiv.org/abs/2406.12045).

### 6.2 Define the conditions without a predetermined hierarchy

The original planning language described fragmented, digitally connected and machine-operable configurations. These are now treated as neutral experimental conditions, not a validated ladder of organizational maturity. A richer configuration is allowed to be irrelevant, costly or harmful.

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

The practical output of the method is a decision packet that a business owner, technical lead and reviewer can challenge together. Keep it short enough to use in a real decision, with supporting evidence linked rather than copied repeatedly. Its purpose is to state what is proposed, why it might help, what could go wrong and which evidence would change the choice.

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

## Research notes and provenance

This draft draws on the approved fictional company profile, the December 4 project handoff, eight role-specific AI research reviews completed on December 6 and the owner's subsequent choice to retain the broader vision with review rigor. The reviewers were separate AI investigations, not external human expert validation. Their dissent and source-access limitations remain in `research/reviews/`.

The primary-source links throughout the text establish the cited intellectual antecedents, study findings or published product framing. They do not validate the fictional company or its proposed causal claims. Some foundational works were checked through publisher abstracts in the review; vendor claims were not independently audited. Recent arXiv papers are preprints whose reported results were not reproduced here. The unavailable Northfield social-post inspiration is not used as factual evidence.

[The claim ledger](claims.md) records evidence classes and publication restrictions. [The draft procurement protocol](../research/protocol/procurement-pilot.md) records the proposed evaluation design and unresolved prerequisites. [The approved company profile](../company/atlas-profile.md) remains historical baseline v0.1; the workflow specification and fixtures carry explicit synthetic extensions. This publication includes no private hidden reasoning, employer information or unrelated personal financial data.
