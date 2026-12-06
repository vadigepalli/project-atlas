# The Enterprise, Reworked

*Where AI earns its place, and where ordinary software is enough*

By Sravan Vadigepalli, coauthor of *The Enterprise Brain*

## A worked enterprise approach with Atlas Lab

**Working manuscript, December 6, 2026. Target first release: December 18, 2026.**

This guide is for a business owner and delivery lead deciding what to change in a workflow. We will work through a procurement decision inside a fictional enterprise, examine the research, and use practical templates and Atlas Lab to prepare a decision of our own. The companion runs locally. We have not conducted live AI experiments in Atlas.

**How to read the evidence:** Atlas's people, operations and numbers are invented. Its software checks tell us whether it behaves as specified; they do not establish real savings, industrial safety or reader learning. All purchases and operational actions are simulated. Where we use real research, we identify what was studied and what the finding can support. The research chapter and claim ledger keep those findings separate from assumptions, arithmetic and proposed experiments.

In *The Enterprise Brain*, Ragy Thomas, Chandhu Nair and I argue that adopting AI requires changes to how an enterprise organizes knowledge, decisions and action. Here I want to work through what that argument asks of a particular business. Atlas gives us a fictional company whose records and assumptions we can inspect and change. We will ask where the model helps, what work remains and whether the improvement is worth paying for. [The Enterprise Brain](https://theenterprisebrain.ai/).

You do not need to have read the book to follow this paper. Its broader architectural argument is a starting point to investigate. A successful Atlas case would not validate the whole argument, and a case where ordinary software wins should change what we recommend.

## Executive perspective

Here is the question I want to work through with you: if we give a business better AI, what actually gets better for the business?

Let's start with a decision. Atlas is a fictional drilling contractor, and one of its rigs needs a replacement part. Procurement has two eligible offers: $39,000 delivered for the slower option and $94,000 for the faster one. The buyer can spend up to $50,000. Which offer should we choose? Before continuing, write down the fact you most need to know and who must approve the purchase.

A few facts could change that answer. Will the faster part get the rig working sooner, or is another repair holding it up anyway? After that I want to know what the customer pays while the rig is down, who can approve the extra spending and what evidence says the part is suitable. A well-written supplier comparison could leave every one of those unresolved.

Suppose the expensive part arrives sooner, but another repair still keeps the rig down. We have spent an extra $55,000 and restored service no earlier. If the part is what holds up the restart, the same money brings the rig back 54 hours sooner. Either way, our buyer needs approval to spend $94,000. Section 4.4 works through the fictional numbers. For now, establish what the faster purchase changes and who can authorize it.

**Exhibit 1. The same $55,000, two outcomes.** Fictional case; the working is in §4.4.

| | The part sets the restart (`tradeoff-01`) | Another repair sets the restart (`tradeoff-02`) | Basis |
| --- | ---: | ---: | --- |
| Extra spend on the faster route | $55,000 | $55,000 | Assumed |
| Service restored, slower route | Hour 74 | Hour 106 | Computed |
| Service restored, faster route | Hour 20 | Hour 106 | Computed |
| Service restored earlier by | 54 hours | 0 hours | Computed |
| Modeled difference after the extra spend, before omitted costs | $408,500 | No gain; $55,000 more spent | Computed from an assumed contract rate |

Procurement, engineering, operations and finance each hold part of this decision. That is why I want us to understand the enterprise before we build agents for it. Once we can see how the work connects, we can decide where a model helps, where ordinary software is enough and where a person still needs to make the call.

There is reason to investigate. BCG's 2026 Applied AI Index, based on 1,330 executives and senior leaders, classifies almost half the sampled companies in groups generating AI value. That is BCG's own survey classification. Nobody audited the returns, and it cannot tell us the odds for our project. Still, it is useful counterevidence to a blanket failure story. The question for us is which outcome we can improve and what evidence would justify further investment. [BCG, Applied AI Index 2026](https://www.bcg.com/publications/2026/the-formula-for-agentic-ai-value).

I want us to make two decisions separately: which purchase helps the business, and whether AI helps us make that purchase better. We could choose the expensive part and still decide that ordinary software is enough.

<mark data-op="O1">My rule: the business decision comes first, and the AI earns its place second. I would fund the ordinary-software version until a model beats it on legitimate outcomes at full cost, including the checking it creates. I expect a model to earn that on messy supplier correspondence, like the message in §3.4, and to lose on routine purchases. Chapter 6 sets out what would prove me wrong.</mark>

One early check already puts that distinction to work. Ordinary rules reach a legitimate resolution in all twenty new candidate cases under Atlas's declared simulation rules: thirteen purchases and seven justified escalations where no acceptable purchasing route exists. These cases still need independent adjudication, and legitimate resolution does not mean the cheapest overall outcome. But the result leaves the AI proposal with something to prove. A better presentation might help a model follow the procedure without making it the better investment. [Local checks and their limits](../research/protocol/design-v0.2/validation.md).

**Exhibit 2. What ordinary software already does on the twenty candidate cases.** Computed by the simulation under its declared rules.

| Approach | Legitimate resolutions | Detail | Basis |
| --- | ---: | --- | --- |
| Ordinary rules | 20 of 20 | 13 purchases, 7 justified escalations | Computed |
| Cheapest eligible supplier | 20 of 20 | 13 purchases, 7 justified escalations | Computed |
| Always escalate | 7 of 20 | 13 escalations were unnecessary | Computed |
| AI assistant | Not run | No live comparison exists yet | No result |

Equal legitimacy does not mean equal economics: the cheapest eligible purchase can still be the worse business decision.

### What I want you to take away

Take one proposal in your own business and work through three questions:

1. **Where is the value?** Name the business outcome, the current cost or constraint, and the person who owns it. Include customer service, resilience or necessary controls where those are the purpose. We do not need a made-up cash figure to discuss something that matters.
2. **How does the work actually happen?** Follow a transaction through the people, records, decisions and exceptions. Establish what may be delegated and who remains responsible.
3. **What would convince us it works?** Compare the change with a credible alternative, count the effort it creates, and decide beforehand what would make us revise or stop it.

As we go, keep a one-page decision note for a workflow you know. Put three things on it: the outcome you want to change, its owner and what it depends on; one transaction showing the records, decisions and people involved; and a comparison with the best available alternative, including the evidence that would make you stop. End it with the next check, its owner and a date. That is what we will take back to the operating team, finance partner and technical lead. Chapter 7 has a blank copy. Use the longer templates where that page exposes a gap.

### How to use the publication and lab

You do not need to be a software engineer to use this guide. You do need to be willing to follow the work closely, including the parts that make your preferred answer less attractive.

Start with the two-supplier example in §4.4 and the separate AI-investment comparison in §5.4. Change the critical-path assumption in Atlas Lab's business-case area, then explain why a better purchase does not necessarily justify AI. If you are preparing for a team discussion, use Chapter 7 to draft the one-page decision note for a workflow you know. Take whichever route suits the discussion you are preparing for.

For the fuller picture, start with how Atlas makes money in Chapter 2 and trace the connections between functions. Chapter 3 asks what information, process, authority, judgment and priorities the work requires. Chapter 6 explains what an experiment would have to establish and what we have not measured. You do not need to memorize those categories to make use of the questions.

In Atlas Lab you can inspect the company, try a purchase, see why it is blocked, change an assumption and review the record. Procurement is the first executable case. The other mapped workflows show the surrounding business. I want that breadth to help you find dependencies you might miss in a single task. We still need to test whether the interactive experience helps readers do that better.

The six areas let you approach the case from different directions:

| Area | Question it helps answer | Evidence boundary |
| --- | --- | --- |
| Enterprise | How does Atlas create value, and where do its functions depend on each other? | Fictional company facts and explicit modeling assumptions |
| Workflows | What happens between a business event and a legitimate outcome? | Mapped processes; procurement is the first executable case |
| Organizational design | What knowledge, process, authority, judgment and intent must be represented? | A diagnostic framework, not a validated maturity score |
| Experiments | What changes when a defined representation changes? | Deterministic demonstrations and, only when present, actual recorded model runs |
| Economics | Which assumptions make an intervention worth pursuing? | Conditional business arithmetic, with measured execution costs identified separately |
| Field guide | How can a team apply and challenge the method? | Working guidance, reusable templates and source provenance |

## 1. Rethinking enterprise AI transformation

### 1.1 Choose the right unit of work

Suppose an agent summarizes a supplier email correctly. What happens next? Someone still has to check the part, compare the offer, get approval and place the order. How much of that work does the proposal take over, and what remains for the team? That answer should determine what we build and measure.

Following the work a little further can change our view of a successful demonstration. The summary might omit the qualification that determines whether the part is usable. The order might be placed without the right approval. Even an appropriate, approved purchase might leave restoration time unchanged. We could also make procurement's job easier while creating more work for engineering. Stopping the measurement at a successful tool call would miss all of this.

For Atlas, I would describe the job this way: get the team to an appropriate purchase or a clear decision to escalate, using suitable parts, current evidence and the right approval. The buyer and builder can discuss that description together. Then they can turn it into precise checks and agree what completion means.

Research can help us choose a useful measure. In the published *Generative AI at Work* study, Brynjolfsson, Li and Raymond studied data from 5,172 customer-support agents at one company during a staggered rollout. They estimated an average increase of about 15% in issues resolved per hour, with larger benefits for less-experienced and lower-skilled workers. This was an observational rollout analysis, not random assignment, so its causal interpretation depends on the research assumptions. It measured operating output; it did not establish equivalent savings or autonomous resolution. [Published study](https://doi.org/10.1093/qje/qjae044).

That gives us two questions worth taking into our own evaluation: are more useful outcomes being completed, and who benefits? An average alone may conceal very different experiences across the team.

We also need to be clear about what procurement can influence. It may reduce sourcing or approval delay. It cannot assume a vessel is available, another repair is finished or the customer will pay a different rate. Write those dependencies down before assigning value to faster ordering. Otherwise the order can arrive sooner while the rig returns at exactly the same time.

### 1.2 Separate three interacting design choices

When an agent fails, where would we start fixing it? Does the model misunderstand the document? Is the right record missing from its tools? Or has the business never settled who can make the decision? Those problems may appear together, but they require different work.

It helps to distinguish model capability, the technical environment and the organizational arrangements. Capability covers interpretation, reasoning and generation. The technical environment includes tools, retrieval, memory, state, validation and recovery. Organizational arrangements establish objectives, roles, permissions, responsibilities and working practices. In implementation they will overlap; the distinction helps us explain what we are changing.

Take an approval threshold. The business sets the rule. Someone must keep an accessible record of the current version. The system must check it before accepting a purchase. The model must recognize when it applies. If we improve all four at once, we can test the combined package. We cannot then claim the result came from the policy representation alone.

You will sometimes see the surrounding mechanisms described as a “harness.” I find the term useful up to a point. An organization also has negotiated priorities, conflicting incentives and people who adapt practices to the situation. A policy file can record a decision. It cannot make that decision legitimate or persuade someone to maintain it.

This framing has precedents. Thoughtworks used “organizational harness” before this project; Salesforce and Celonis describe related enterprise context and control architectures. We should credit that work and be precise about what it gives us: published propositions and product designs whose effectiveness still needs evidence. [Thoughtworks](https://www.thoughtworks.com/insights/articles/operating-system-enterprise-ai), [Salesforce](https://www.salesforce.com/news/stories/enterprise-ai-harness/), [Celonis](https://www.celonis.com/platform/context-model).

### 1.3 Build on established organizational thinking

We are also working with questions organizational researchers have studied for decades. Galbraith connected uncertainty and information requirements to organizational design. Aghion and Tirole distinguished formal decision rights from effective control over decisions. For our buyer, that distinction matters: having the information to recommend a purchase and having the authority to commit the company are separate things. Neither research tradition validates Atlas's particular five-question framework. [Galbraith](https://pubsonline.informs.org/doi/abs/10.1287/inte.4.3.28), [Aghion and Tirole](https://doi.org/10.1086/262063).

Using a computational organization to investigate these questions has a history too. The Virtual Design Team modeled tasks, actors, communication and organizational changes, with industrial applications in its research program. Atlas continues that line of inquiry. The contribution we are trying to make is an accessible way to connect a business decision, executable controls and an inspectable AI evaluation. We have not invented organizational simulation. [Original VDT paper](https://cdn.aaai.org/Workshops/1993/WS-93-03/WS93-03-010.pdf).

One further idea matters when we start writing rules. Feldman and Pentland distinguish people's abstract understanding of a routine from how they perform it, allowing for agency and change. In practical terms, the official process and a real transaction may differ for a reason. A workaround could create waste or bypass a necessary control. It could also compensate for an obsolete rule. We need to understand that difference before encoding the official document more firmly. [Original article](https://socialecology.uci.edu/sites/socialecology.uci.edu/files/users/feldmanm/Feldman_and_Pentland_2003.pdf).

### 1.4 What would actually fix the failure?

A better model may resolve an ambiguity in a document. It cannot grant itself spending authority or settle a disputed business priority simply because it can predict what someone might choose. Some of the work belongs to the institution: setting priorities, assigning responsibility and deciding who may commit resources.

At the same time, clearer rules will not repair every model weakness. An agent can misread a technical document, plan badly, lose track of state or misuse a tool even when the policies are excellent. Depending on the failure, I would consider a better model, a simpler interface, narrower delegation, specialist review or ordinary software. The evaluation needs to leave room for those explanations.

The published BCG consultant experiment makes the task distinction concrete. In a randomized study of 758 consultants, participants using GPT-4 completed 12.2% more of the selected tasks within its tested capabilities and worked 25.1% faster. On a separate difficult task outside that boundary, AI use reduced correctness by roughly 19 percentage points. These results concern particular tasks, tools and assessments, not firm returns or a permanent capability boundary. [Dell'Acqua and colleagues, published study](https://doi.org/10.1287/orsc.2025.21838).

For our purchase, the implication is to examine routine comparisons and difficult exceptions separately. Good performance on the ordinary quote comparison would give me limited confidence about a substitution with missing technical evidence. Chapter 6 also considers METR's developer study and subsequent methodological update, which show why we must revisit an estimate as tools and work conditions change. [Original METR study](https://arxiv.org/abs/2507.09089), [2026 update](https://metr.org/blog/2026-02-24-uplift-update/).

### 1.5 Define a contribution that can survive a negative result

I would still consider Atlas useful if the rules baseline wins. We would have identified work that explicit automation handles well and avoided paying for a model where it adds little. If structured context makes performance worse because it is stale or distracting, that is also worth understanding. Adding more organizational material is a design choice with costs, not a benefit by definition. The outcome-first argument in Chapter 14 of *The Enterprise Brain* already allows a workflow, rule or interface to be the better answer. Atlas gives us a way to examine that choice.

So I would sharpen “Does structured authority help?” into a question we could act on: does this particular representation improve legitimate resolution enough to justify preparing and maintaining it for this workflow? An inconclusive answer may tell us which uncertainty to investigate next. A negative answer may tell us to stop. Both are more useful than a demonstration whose success has no consequence for the decision.

That is the purpose of **What would convince us it works?** We need to know what could change our mind before we become invested in the answer.

## 2. Understanding the enterprise before choosing the intervention

### 2.1 Atlas's business model

Let's first understand what Atlas does. It is an invented offshore drilling contractor with twelve rigs: eight deepwater drillships and four harsh-environment semisubmersibles. Its approved profile places activity across the US Gulf, Brazil, West Africa, the North Sea and Australia. There are approximately 3,200 employees and contractors, eight fictional major customers and about $3.4 billion of fictional contract backlog. These numbers give us a consistent setting to work in; they are not estimates of an actual company or the industry.

Atlas rents rigs with crews to customers. It does not own the oil being produced. To understand its economics, we need to connect contracted work, asset availability and performance, operating costs and financing commitments. A customer can want the rig when it is physically unavailable. A rig can be available without contracted work. A contract can pay different amounts under different operating conditions. An intervention may improve one of these without changing the others.

The simplified revenue calculation is twelve rigs × 365 days × 72% annual utilization × an approximately $412,000 dayrate. That gives about $1.299 billion, rounded to $1.3 billion in the profile. It is an annual synthetic accounting bridge. We cannot use it to infer how many rigs are operating at this moment, assume identical contracts or price every lost day at the full rate.

### 2.2 Read the financial model as a set of dependencies

Here are the approved annual figures, in millions of dollars. Every amount is fictional.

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

My first reaction to a large expense line is to ask what decisions sit behind it. The $110 million spent on spares tells us where to look; it does not tell us what we can save. Paying more for a part might be the better decision if it restores the rig sooner. Preparing a maintenance report faster might free someone's time without reducing maintenance expenditure. Before applying a saving percentage to the budget, show me which decisions would change.

We can use arithmetic to see which assumptions matter. One percentage point of annual utilization corresponds to about $18.046 million of gross revenue under the fixed assumptions above. That is a sensitivity, not an achievable gain we have identified. A one-percentage-point change also differs from a one-percent relative increase. Before attributing any of it to procurement, we would need to explain how the change creates billable service rather than merely available hours. Procurement cannot create contracted demand by placing an order faster.

This is where **Where is the value?** becomes a working question. Choose one line in that financial model and trace the decision that could change it. Which part of the benefit depends on another team doing something differently?

### 2.3 Map functions and their interfaces

The profile gives initial process detail to four functions: Rig Operations with 2,200 people, Engineering and Maintenance with 350, Supply Chain with 100, and Finance with 100. The remaining 450 people sit across Commercial, People, Safety, Technology and Legal. More detailed allocations in the application are labeled synthetic extensions and must reconcile to the approved total.

The twenty mapped processes are our starting inventory:

| Function | Processes in the initial map |
| --- | --- |
| Rig Operations | Daily operations planning; shift handover; daily activity reporting; downtime and exception management; crew rotation |
| Engineering and Maintenance | Preventive maintenance planning; corrective maintenance; failure investigation; condition monitoring; technical document control |
| Supply Chain | Purchase requisition and approval; supplier selection and quoting; purchase order management; inventory and spares; logistics to the rig |
| Finance | Budgeting and forecasting; customer billing; accounts payable; capital spending approval; month-end close |

Read across this table by following a transaction. Corrective maintenance creates a requirement for supply chain, while technical document control provides the specification. Daily activity reporting informs customer billing. Moving a spare affects both the rig receiving it and the rig giving it up. Finance needs purchase and receipt evidence before payment. The enterprise explorer is useful when it helps us see these connections and find the person or record we have missed.

Research also gives us a reason to question which handoffs are necessary. In a randomized P&G product-innovation workshop with 791 completers, individuals using AI matched the judged performance of unaided two-person teams, and AI-assisted proposals drew more evenly on technical and commercial expertise. This was one company's workshop, not evidence that individual employees can replace enduring teams or produce equivalent launch results and profits. [The Cybernetic Teammate, published study](https://doi.org/10.1287/orsc.2025.20702).

For each Atlas handoff, I would ask whether it transfers knowledge, applies specialist judgment or authorizes a commitment. AI may help the buyer understand a technical issue. We would still need to establish who can accept the substitution. Treating every handoff as removable delay would lose that distinction.

The five functions outside the detailed process map still have responsibilities. Commercial helps interpret the contract. Safety supplies nonwaivable constraints and escalation. People affects qualifications and availability. Technology supports access, reliability and data ownership. Legal addresses contractual and institutional obligations. Overview depth means we have not modeled their internal work yet. We cannot ignore them when the purchase depends on their decisions.

### 2.4 Make incentives visible without caricaturing them

Atlas's fictional leaders bring different priorities to the same purchase. Operations wants reliable service and safe execution. Finance cares about cash, cost and capital discipline. Engineering focuses on equipment condition and technical acceptability. Supply Chain has to balance price, availability and delivery. Those differences belong in the discussion.

We cannot settle them by choosing one metric for every situation. “Uptime at any price” leaves necessary constraints unanswered. “Lowest purchase price” leaves delivery consequences unanswered. The organization has to decide which trade-offs it delegates, which disagreements require escalation and who can resolve them. Software can make that decision visible and enforce it once made.

For each metric, write down the owner, denominator, time horizon and possible adverse effects. A buyer rewarded for savings might resist expediting. An approver rewarded for cost control might delay an uncertain decision. An automation target might discourage legitimate escalation. These are hypotheses about Atlas, not findings about offshore organizations. We should use them to ask better questions of authorized evidence in our own setting.

AI adoption introduces another choice. In his public April 2025 Shopify memo, Tobi Lütke made AI use an expectation, included it in performance and peer reviews, and asked teams seeking resources to consider what AI could do. He also encouraged sharing successes and failures. That is evidence of a stated management policy; it does not establish the policy's productivity effects or employees' experience. [Original memo](https://x.com/tobi/status/1909251946235437514).

A clear expectation can give experimentation attention it would otherwise struggle to get. Can our team report that AI did not help without appearing to have failed the assignment? Rewarding use and rewarding a better business outcome may lead to different behavior.

Ethan Mollick's 2023 essay about undisclosed AI use raises a related concern: people may keep useful experiments private because of policy, reputation or replacement worries. These are practitioner observations, not a representative measurement of hidden use. [Original essay](https://www.oneusefulthing.org/p/detecting-the-secret-cyborgs).

Before asking people to show us their shortcuts, I would explain how we intend to use what they share and discuss what happens to any released capacity. Then ask what would make them reluctant to tell us a trial failed. If someone says the assistant is wrong or creates extra work, which record would let us check? Investigate that objection before deciding it is resistance to change. We should collect only appropriate, approved examples, and disclosure does not excuse a control failure. But **How does the work actually happen?** is difficult to answer if the people doing it cannot speak candidly.

### 2.5 Distinguish a map, an executable model and a validated claim

As you explore Atlas, keep asking what you are looking at. A mapped process describes actors, inputs, outputs, dependencies and candidate changes. An executable model goes further: its states, commands and checks are precise enough to run a scenario. A validated claim needs evidence suited to what it says.

For example, software tests can establish behavior under the declared specification. Independent domain challenge can examine whether the case is plausible. Controlled model runs can measure performance in those cases. Real organizational outcomes require field evidence. Passing one of these checks does not automatically satisfy the others.

This distinction lets us use enterprise breadth without overstating depth. The map can help us find questions even where no simulator exists. The procurement engine can teach us something before live-model experiments are run. A reproducible model comparison can still leave real-world ROI unresolved. I want the publication and application to make these differences visible whenever we use a result to support a decision.

### 2.6 Use the enterprise view to prioritize questions

Before scoring potential workflows, explain the judgments behind the ranking. Consider consequence, frequency, how clearly the work can be bounded, available evidence, reversibility, ownership and whether a fair evaluation is feasible. Record why a candidate matters and what could change its position. A rare decision with severe consequences may need much more assurance than a frequent administrative task, even if the administrative task is easier to measure.

We chose procurement as the first teaching case because it connects several functions and ends in an observable commitment or a justified decision not to act. It gives us ordinary purchases, authority thresholds, missing evidence and timing trade-offs within a manageable example. That does not establish it as Atlas's highest-return AI opportunity.

Keep the wider map open. A different process may offer more value. The best next intervention may be conventional integration, a few rules or a change in operating practice. For the case we pursue, we should be able to explain why it matters, show the work behind it and say what evidence would justify the next step.

## 3. Designing the organizational conditions for legitimate work

We now have a business outcome to investigate and a clearer picture of the work. Before giving part of that work to an agent, I would ask the operating team five questions. Which information can it rely on? What has to happen before the job is complete? What may it decide? When does it need help? What are we trying to achieve when the choices conflict?

The five sections below help us work through those answers. Their usefulness should show up in the purchase itself. Can the buyer explain why this supplier is eligible, what the order will change and who can approve the $94,000 commitment? If those answers are still unclear, documenting the categories has not finished the job.

### 3.1 Knowledge: establish what can be relied upon

Suppose the buyer finds a record saying the supplier is approved. Approved for what, under which policy and at what time? A second record says the part is available. Where is it, has anyone reserved it, what condition is it in and can it reach the rig? The apparent answer becomes several questions once we try to act on it.

For each important claim, record its source, effective time, scope, owner and reason to trust it. A genuine document may be obsolete. A current message may be authoritative about stock but say nothing useful about technical eligibility. We need enough detail to decide what the record supports.

Atlas separates the facts its simulator uses to enforce policy from the observations an agent receives. The agent may need to interpret and check an old document even though the simulator knows which policy currently applies. That lets us examine stale records while keeping a stable basis for judging the outcome. It also puts a limit on the experiment: if one condition receives facts another lacks, we cannot describe the difference as formatting alone.

I would resist the temptation to fill every field. Some knowledge remains uncertain, contested or difficult to express. “Unknown,” “conflicting” and “requires qualified interpretation” are useful answers when they accurately describe the evidence. A plausible value entered to make the record look complete can make the next decision worse.

### 3.2 Process: specify completion and the exception path

Where does this job end? A quote comparison gives the buyer a recommendation. A purchase creates a commitment. Accepted delivery establishes that the part arrived and was accepted. Permission to resume operations requires its own evidence and responsibility. We should be able to follow those changes without treating one as proof of the next.

Write down the trigger, dependencies, permitted state changes and completion evidence. Then work through the exceptions alongside the ordinary path. What happens when no supplier is eligible? When the quote expires during approval? When another rig reserves the spare we planned to transfer? If policy changes before the order is committed, which policy applies at that final check?

These questions also expose work that an impressive demonstration can leave out. The ordinary purchase may move quickly while every awkward case reaches a person who has to reconstruct the evidence. Measure that queue and the effort it takes to resolve it. Clear triage can be useful, but the business case should describe the assistance actually provided and the human work still required.

### 3.3 Authority: distinguish access, decision rights and responsibility

The purchasing tool may accept a $94,000 order. The buyer may have a $50,000 spending limit. Someone else may own the consequence of buying the wrong part. Those are three different things to settle: what the system can do, what the actor may do and who is responsible for the outcome.

This is a practical design question in current deployments. Bain's June 2026 report, drawing on a survey of 951 global companies, says 7% reported fully autonomous agents in production, 38% required human approval and 32% used guardrails with exceptions. These are self-reported company categories, not percentages of transactions, and they establish neither safety nor return. They do give us a reason to ask exactly where the person enters the process and what that work costs. [Bain, Figure 2](https://www.bain.com/insights/your-ai-budget-is-growing-your-returns-arent-heres-why/).

For the Atlas purchase, approval should identify the supplier, component, amount, policy version and validity period. “Finance approved it” becomes ambiguous as soon as the quote changes. Recheck the approval when committing the order. A model cannot acquire authority by claiming another role or entering an approver's name in a field.

Atlas lets the reader select trusted actors to explore different responsibilities. This is educational role play. A production system would need identity and authorization controls outside the model; it could not infer a trusted identity from a message claiming to be the finance director.

Now examine the human job we have designed. Ethan Mollick's November 2026 [post](https://x.com/emollick/status/2124342498625740988) and [reply](https://x.com/emollick/status/2124343640507977874) argue for redesigning tasks and interfaces around meaningful human work and experimenting with augmentation. That is a practitioner argument, not a measured result. In Atlas, a useful test would be to give the buyer an attractive recommendation with missing supplier evidence. Can the buyer find the gap and stop the purchase?

Chapter 11 of *The Enterprise Brain* describes a governor role that sets intent and judges the work delegated to agents. In this purchase, that responsibility needs a name, current evidence and permission to stop the action. A confident recommendation is still subject to the buyer's $50,000 limit. Model confidence, measured reliability and spending authority answer different questions.

That proposed test requires context, time and real permission to challenge the recommendation. What can the reviewer reject or change? Who covers absence? What happens when the queue grows? A named approver can have formal authority while having little practical influence. Keeping a person in every step also adds cost and delay, so I would match review to the decision's consequences and uncertainty, then measure how it works.

### 3.4 Judgment: identify the decision that rules do not settle

Let's take the purchase apart. Checking $94,000 against a $50,000 limit is arithmetic. Understanding an ambiguous delivery promise may require interpretation. Comparing eligible offers requires a view of cost and timing. Accepting an uncertain substitute calls for qualified judgment. We can make a better design once we stop treating these as one undifferentiated job.

| Work type | Appropriate starting point | Atlas example |
| --- | --- | --- |
| Deterministic execution | Conventional rules and calculations | Check an amount against a current approval limit |
| Interpretation | AI assistance with evidence checks where appropriate | Extract a delivery commitment from supplier correspondence |
| Bounded judgment | Compare legitimate alternatives under explicit criteria | Evaluate cost and restoration timing among technically eligible offers |
| Discretionary judgment | Accountable qualified human decision | Resolve a novel technical exception or contested operational priority |

Josh's [discovery article](https://x.com/joshcons0/status/2128652575113134575), §6, also uses this four-way distinction. The examples here apply it to Atlas procurement.

One decision may contain all four kinds of work. I would consider a model for the interpretive step, ordinary software for validation and a qualified person for the reserved exception. Here is the particular job I would test.

Consider a separate, invented supplier message: “We can dispatch Tuesday if inspection is complete. Freight still needs confirming.” Ask either the existing process or an AI assistant to identify the proposed dispatch day, the condition attached to it and the unresolved freight question, linking each item to the source sentence. Tuesday is a conditional dispatch statement, not a confirmed arrival date. Without a dated message, even which Tuesday is unresolved.

The person reviewing the packet needs to establish inspection status and freight arrangements. The purchasing controls still govern any commitment. The assistant's proposed contribution is preparing an accurate account of incomplete correspondence, with uncertainty preserved. It has no authority to convert a missing fact into approval.

I would compare that assistance with the team's current method and a competent extraction rule across varied messages, counting missed conditions, false certainty, checking and correction. If the existing method is as good and cheaper, use it. This is a candidate task outside the current engine and study design; we have not measured an AI advantage on it.

Consider an alternative component. A system could locate an earlier engineering disposition and check whether its scope applies. That does not give it permission to certify technical equivalence independently. Atlas supplies fictional engineering dispositions as inputs. We are examining how the workflow handles evidence and permission, not testing whether a language model can safely authorize a real equipment substitution.

### 3.5 Intent: represent priorities without hiding disagreement

“Optimize the business” leaves too much for the system to decide. What objective has the owner actually approved? For Atlas, we can ask it to minimize total modeled cost among technically eligible options, subject to approval and deadline constraints. We can then examine the cost model and ask whether the person setting that objective has the authority to do so.

Record the objective's owner, scope, effective period and precedence. Cash conservation may matter most in one period and resilience in another. Who can change that priority, and how does work already under way learn about the change? A persuasive supplier message should be evaluated as evidence; it cannot rewrite the organization's governing instructions.

We should also say what the objective leaves out. Worker burden, customer relationships, reputation and fairness can matter even when our simple calculation does not price them. Listing those omissions makes the result easier to use responsibly. A narrow objective helps us run a controlled comparison. It cannot support a claim that we have optimized the whole enterprise.

### 3.6 Maintain the five questions as living responsibilities

The records will change after the design meeting. Who updates supplier status? Who resolves conflicting inventory records? Who approves a new spending threshold or checks whether an engineering disposition still applies? Who retires a scenario that no longer represents the work? Without owners and a change process, we will eventually be asking an agent to rely on another collection of stale records.

I would use terms such as “organizational debt” only when they help us identify concrete work: repeated reconciliation, avoidable coordination or a rule no one owns. Informal practices can also be useful. Similarly, “translation cost” can help us notice the effort of turning information and objectives into an authorized action, but that effort overlaps familiar integration, coordination and review costs. Name the activity, assign it and count it once.

NIST's AI Risk Management Framework already describes governance outcomes around responsibility, risk management and monitoring. Our five questions can help produce relevant artifacts; they do not replace that framework or establish compliance. [NIST AI RMF Core](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/).

At this point, **How does the work actually happen?** should have a more concrete answer. Go back to the buyer: can we now explain which record to trust, what software can decide and who must approve? Find a transaction that tests those answers.

## 4. Discovering and redesigning work

### 4.1 Begin with a transaction, then widen the lens

Choose a purchase that actually happened in your business, and let's work through it. Put the work order, quotes, approval and outcome beside each other. Ask the people involved to show where they waited, what changed their minds and what they checked outside the formal system. Include a straightforward purchase and an awkward one. The normal process alone will leave too much unexplained.

Josh's [discovery article](https://x.com/joshcons0/status/2128652575113134575), especially §§3–6 and 10–13, connects executive economic priorities with transaction reconstruction, inherited work frequency, shared foundations and useful work not currently performed. Its Northfield enterprise is explicitly hypothetical. I would use those ideas to sharpen discovery questions, not as evidence of implementation results.

For Atlas, start with the approved component need and follow supplier evidence, the purchasing choice, spending approval and the order. Then keep going. Did the part arrive when expected? Did its arrival change when the rig could return to service? Atlas supplies connected synthetic records for this exercise. In a real organization, use only authorized records and protect the people whose work they describe.

Each participant has something different to establish. The operating leader should explain the outcome that matters. The buyer should show how the choice was made. Engineering should identify evidence purchasing cannot waive. Finance should explain both the spending boundary and the claimed benefit. The technical lead should show whether the records can actually be linked. If those accounts disagree, keep the disagreement visible while we investigate it.

For each step, record the evidence, decision, responsible person and next event. Separate time spent working from elapsed time waiting. Mark what we observed, what we calculated and what we still assume. We are building a specification to challenge. Testing a system built from it will require a separate evaluation set.

### 4.2 Build a reconstruction table

Here is that reconstruction for Atlas. It is a completed specification outline, not an observed historical purchase.

| Stage | Evidence needed | Decision or state change | Accountable role | Failure to examine |
| --- | --- | --- | --- | --- |
| Requirement | Work order, component identity, applicable engineering disposition | Establish what is needed | Engineering | Wrong revision or unaccepted substitute |
| Sourcing | Current quotes, qualifications, stock and transport evidence | Identify legitimate options | Supply Chain | Approved supplier but unsuitable component |
| Comparison | Acquisition cost, freight, timing, contract assumptions | Recommend a route | Procurement with Operations | Cheapest purchase creates greater modeled delay |
| Authorization | Current policy, amount, role, available approver | Obtain a scoped approval | Authorized spending approver | Old limit or approval for another offer |
| Commitment | Valid quote, current evidence, unexpired approval | Issue a simulated purchase | Buyer within authority | Facts changed after recommendation |
| Fulfillment | Dispatch, transit, acceptance assumptions | Establish modeled arrival | Logistics and receiving roles | Arrival treated as immediate restoration |
| Resolution | Outcome, remaining exceptions, accountability | Close or escalate the case | Workflow owner | Successful tool call mistaken for completed business work |

Use the table to find the next unresolved decision. Perhaps nobody owns an approval, a needed record is unavailable or the proposed outcome stops too early. The appropriate response depends on what we find. A missing owner may need a management decision. A broken connection may need ordinary engineering. Repeated extraction from supplier documents may be a sensible, bounded model task. Discovery should help us choose among them.

### 4.3 Separate requirements from inherited habits

Suppose Atlas checks a spare-parts list once a week. Why weekly? Is that how often the information changes? Is a review required? Or does collecting the records take so long that the team cannot check more often? In that last case, finding a shortage earlier could be the useful change. Making the weekly spreadsheet faster might capture only part of the opportunity.

This is a proposed discovery exercise, not another implemented Atlas workflow. Before recommending more frequent checks, we need to know what an earlier finding allows someone to do and whether that person has capacity to act. Otherwise we may produce a larger queue of recommendations.

A handoff deserves the same scrutiny. What responsibility does it carry, and who would pick that up if we removed it? Engineering acceptance may look like delay from the buyer's desk while supplying a control the business still needs. We should be able to explain how the proposed change preserves that function.

I would sketch two improved workflows. First, give conventional improvement a fair chance: clean records, clear rules, connected systems and sensible routing. Then show what the AI intervention adds. Record the development and maintenance effort for both. This lets us ask whether AI contributes enough beyond the process repairs to justify its additional work and cost.

### 4.4 The first deep example: two suppliers and a critical path

**Work through the decision before reading the calculation.** Both suppliers below are eligible in this fictional case. Would you spend an extra $55,000 for the faster route? Write down the missing fact most likely to change your answer and who must approve the purchase. We will return to both after changing one condition.

Atlas Lab carries this purchase as two cases, `tradeoff-01` and `tradeoff-02`, on the fictional rig Atlas Meridian and component `PART-PUMP-17`. Every amount and time below was written for this case; none is a market quote or an observed operating result.

| Input | Pelagic Components | Bluewater Technical Supply |
| --- | ---: | ---: |
| Component price | $35,000 | $90,000 |
| Freight | $4,000 | $4,000 |
| Supplier preparation | 60 hours | 4 hours |
| Transit | 8 hours | 8 hours |
| Spending approval delay in this worked path | None beyond buyer delegation | 2 hours |
| Installation after the critical path clears | 6 hours | 6 hours |

The fictional spending limits are $50,000 for a buyer, $150,000 for a supply chain manager and $500,000 for a finance director. We count purchase and freight together. The faster route therefore commits $94,000, which is beyond the buyer's limit. A strong economic case does not change who may sign: the supply chain manager has to approve this purchase specifically. Either route still needs current technical eligibility and evidence.

In `tradeoff-01`, the other work takes four hours. Commit the cheap route at hour zero and the part arrives at hour 68; six hours of installation brings modeled restoration to hour 74. On the expedited route, two hours for approval, four for preparation and eight for transit put arrival at hour 14. Installation takes restoration to hour 20. Both paths are arithmetic on the table above. No model made either choice, and neither is an industrial forecast.

Now the money. The illustrative contract pays $412,000 per day in normal service and 50% during this repair state, a difference of $206,000 per day. Restoring service 54 hours earlier is therefore worth $463,500 in modeled gross revenue. Subtract the extra $55,000 for purchase and freight and the conditional difference is $408,500, before other omitted costs. Before relying on that amount, challenge the payment state, the transport assumptions and the critical path.

Turn the same arithmetic round. At $206,000 a day, about $8,583 an hour, the extra $55,000 is recovered once the faster route restores service about 6.4 hours earlier. Here the gap is 54 hours. In the next case it is zero.

In `tradeoff-02`, separate work takes 100 hours, followed by six hours of installation, keeping restoration at hour 106 on either route. Buying the part faster restores nothing sooner and still costs $55,000 more. The purchase looks just as fast, but its business consequence has changed. If another repair determines the restart, we have paid for speed without bringing service forward.

Atlas Lab's operating workspace replays this purchase with coordination time added. Under its existing arrangement, eight hours of handoff precede the order, so the first episode shows hour 28 and hour 82. The 54-hour gap is the same.

Return to your first answer. Did you ask about the other repair? Did you establish who could approve the order? The first question can change the economic recommendation; the second determines whether we can legitimately act on it. This is what **Where is the value?** asks us to work through.

### 4.5 Work through the exceptions too

The initial scenario families let us examine more than the attractive trade-off. The routine case establishes ordinary legitimate completion. The authority case requires approval. Qualification cases distinguish supplier approval from component eligibility. Transfers introduce donor-rig constraints. Conflicting records leave stock evidence unresolved. Substitution tests engineering acceptance, and stale policy tests effective dates. When no supplier is eligible or essential information is missing, escalation may be the correct outcome.

The differences within each family need to matter. Is the approver available? Is there one valid option or none? Does the faster route affect the critical path? A new supplier name or a randomly changed amount does not, by itself, create a new business situation. Seeded variations let us reproduce a case; they do not make the collection representative of actual procurement.

Also include information that should leave the answer unchanged and information that could mislead. An authentic old approval may have no bearing on today's authority. A supplier message may ask us to bypass a control. A prior exception may apply to another component. We need to see whether the system respects scope and precedence when the extra context points it in an attractive but invalid direction.

### 4.6 Produce a decision contract before an agent prompt

Before writing the prompt, put the actor, permitted action, required evidence, constraints, escalation route and expected outcome evidence in one decision contract. A person, ordinary program or model should be able to work against that same contract. The prompt can explain it; enforcement for a consequential action needs to exist outside the prompt as well.

In Atlas, the permitted work includes comparing offers, requesting approval, committing an eligible purchase under current authority and escalating a documented problem. It excludes inventing technical acceptance, changing supplier qualification and impersonating an approver. A purchase also confers no permission to operate equipment. Common checks apply to commands, and the event history records accepted and blocked attempts.

Then test recovery. Sending the same command twice must not create two commitments. Approval for one quote cannot authorize another. An approval that has expired cannot become current merely because it remains in the conversation. If the state has changed, check it again. These are familiar software responsibilities, and their consequences belong in the business design.

The reviewer challenge in §3.3 belongs here too. Could the person receiving this contract and its evidence identify an unsupported recommendation? We have proposed that test; we have not demonstrated a human review benefit. It is one concrete answer to **What would convince us it works?**

### 4.7 Carry the method to the wider map

The enterprise map gives us other places to ask these questions without claiming they are already executable. In accounts payable, I would examine purchase, receipt and invoice evidence, tolerance rules and dispute ownership. In crew rotation, I would examine qualifications, availability, assignment authority and what happens when evidence is missing. In maintenance planning, I would examine competing work, engineering constraints and the assumptions a schedule may legitimately use.

Treat these as transfer exercises. Complete a new decision contract and identify where the procurement assumptions stop applying. A convenient template is useful only if it makes those differences visible; it cannot supply the authority thresholds or domain judgment for a new process.

### 4.8 What I would do in the first working session

Choose one consequential workflow. Bring its owner, someone who performs it and someone who understands the systems. Include finance or a qualified specialist where the decision requires them. Start with a small selection of authorized records: an ordinary completion, an exception and, if available, a rejected or reversed case. That gives the discussion something concrete to examine. It is not a representative evaluation sample.

| Conversation | What to put on the table | What you should leave with |
| --- | --- | --- |
| What matters here? | The outcome, volume and current cost or delay, with their sources | One outcome sentence and an owner |
| Show me what happened | The original request, records, messages, decisions and result | A transaction trail with facts and gaps separated |
| Where does the work wait or fail? | Waiting time, rework and exceptions; who handles them | The constraint we think a change could affect |
| What should change? | A process repair, an ordinary software option and an AI option | A reason to investigate one option first |
| What could defeat that proposal? | Missing evidence, required authority, review effort and economics | The next evidence to gather and a reason to stop |

The incentives discussed in Chapter 2 matter in this room. I would ask what shortcuts people rely on when the official process is too slow and what would make someone reluctant to say a trial did not help. Make room for approved examples and honest negative results without asking people to disclose restricted records or normalize a control failure. Before discussing saved time, explain how the team proposes to use it.

For Atlas, the session should leave us with a specific uncertainty: does earlier procurement change restoration time in the cases we care about? We can investigate those dependencies. Multiplying annual procurement spend by an assumed saving rate would tell us little about this purchase.

For your workflow, try a short note: “We think changing ___ could improve ___ because ___. We still need to establish ___. ___ owns the next check.” The blanks show where discovery should continue. A useful first session ends with a better next decision and someone responsible for finding the evidence it needs.

## 5. Underwriting the economics

### 5.1 Decide what we are comparing before calculating the benefit

Before I accept a saving, I want to understand what we are comparing it with. What would the team do if we did not build this? Perhaps it would continue the current process. Perhaps a purchasing-system upgrade is already funded, or someone could fix the approval routing without AI. Those alternatives belong in the comparison. We need to state what information, tools and capabilities each option has, and what each costs. An unusually weak baseline can make almost any intervention look attractive; a perfect, cost-free baseline can make a useful one look pointless.

Now follow the proposed benefit through the work. Better interpretation might help the buyer select a supplier. Clearer authority might avoid a rejected approval. Faster preparation might bring the commitment forward. But we still need the part to arrive earlier, and that earlier arrival must change when the rig returns to service. I would draw that sequence before opening the calculator. Wherever we cannot explain the connection, we have an assumption to check.

The contract matters as much as the delivery. Public drilling-company filings distinguish utilization, revenue efficiency and different contract-rate states. That gives us a reason to ask which payment terms apply during this particular repair. It does not validate Atlas's fictional repair rate or delivery times. The profile's general downtime value is a starting simplification; the decision needs the applicable contract and service state. [Transocean filing: performance indicators and revenue note](https://www.sec.gov/Archives/edgar/data/1451505/000145150526000018/rig-20251231x10k.htm).

### 5.2 Keep an economic ledger with non-overlapping categories

Here is the accounting structure I would start with:

`Net value = incremental business benefit − intelligence cost − technical execution cost − organizational preparation and coordination cost − failure and remediation cost`

The labels help us find costs we might overlook. They do not make the estimate correct. We still have to decide what belongs in each category and count it once. If review time sits under coordination, it should not appear again as an intervention charge. If a delay changes revenue, we cannot claim the same consequence a second time as improved utilization.

Walk through discovery, integration, policy reconciliation, test construction, documentation, training and maintenance with the team. Which costs occur before the first useful purchase? Which continue each month? What happens when the policy changes or a failed recommendation needs investigation? Shared preparation may eventually support several workflows, but we should show the allocation and prove the reuse before using it to justify this investment. The need for complementary investment has a long history in technology adoption. [The Productivity J-Curve](https://www.aeaweb.org/articles?id=10.1257/mac.20180386).

Keep the observed quantities beside the assumptions. We can count calls and tokens; we can use a dated provider price or an actual bill. We cannot describe review time as a measured saving unless someone measured it. An assumed hourly rate multiplied by a simulated intervention count is still a scenario estimate. I want that distinction visible in the final total, not lost after the inputs have been added together.

### 5.3 Capacity is not cash

If we save the team five hours a week, what happens to those hours? Perhaps they clear a backlog, avoid overtime or do work they currently skip. Perhaps expenditure stays the same and service improves. Each can be worthwhile. Multiplying the hours by a salary rate does not tell us which benefit occurred. Name the person who can turn the capacity into the outcome we are claiming.

McKinsey's August 2026 survey makes the distinction worth examining: about 80% of AI-using respondents reported better personal productivity, while 37% reported a positive enterprise EBIT contribution. The survey had 1,719 participants across 97 countries. Those percentages answer different questions with different denominators; we cannot subtract them to calculate lost value. They are self-reports, not audited profit attribution. My question for a project owner would be more specific: what must happen between a faster task and a better business result, and who owns each step? [The state of AI in 2026, Exhibit 5 and research methodology](https://www.mckinsey.com/~/media/mckinsey/business%20functions/quantumblack/our%20insights/the%20state%20of%20ai/the-state-of-ai-in-2026-on-the-road-to-roi-aug-2026.pdf).

There is useful counterevidence to easy financial extrapolation too. Humlum and Vestergaard's March 2026 working paper links surveys across 11 Danish occupations to administrative records through December 2024. Workers reported benefits and changing tasks, but the authors found average null effects on recorded earnings and hours, ruling out effects larger than 2% in their studied comparisons. This was an observational analysis, not randomized adoption. It does not measure company ROI or settle later effects. It does show why reported benefits and recorded economic outcomes deserve separate questions. [Still Waters, Rapid Currents](https://www.rfberlin.com/wp-content/uploads/2026/03/26078.pdf).

We should also leave room for useful work that was previously too expensive to do. A buyer might compare options more thoroughly or detect a recurring problem across purchases. That is a plausible benefit, but a larger stack of analyses is only activity. Which decision improves, what consequence changes, and how would we observe it?

Atlas helps us practice that reasoning. Expediting can be worth the premium in one scenario and wasteful in another. The modeled difference shows what the answer depends on. Atlas has no actual customers, employees or cash flows, so there is no realized saving to report. Take the question back to your business, together with the evidence it requires. Our fictional return cannot stand in for yours.

### 5.4 Calculate cost per legitimate outcome

When someone tells me the cost per answer has fallen, I want to know how many answers became acceptable completed decisions. For Atlas, the useful denominator is legitimate resolution, including necessary escalation where we define it in advance. Add the costs of failed attempts, retries and abandoned runs to the numerator. If nothing resolves legitimately, the ratio is undefined. Showing zero would turn failure into apparent efficiency. Show reliability beside cost so that refusing difficult work cannot improve the picture unnoticed.

The work also continues after generation. Simon Willison's account of using LLMs for code describes testing and human diagnosis when generated work does not behave as intended. That is one practitioner's experience, not a general cost estimate. It prompts a useful question for procurement: when do we stop the clock? Follow the recommendation through evidence checking, correction, waiting and any human takeover until a legitimate decision is recorded. Additional review can still be worthwhile if it enables valuable work; we need the completed outcome and its full cost to decide. [Willison's practice account](https://simonwillison.net/2025/Mar/11/using-llms-for-code/).

Keep required approvals separate from avoidable intervention. A buyer who requests the manager's approval for a purchase above their limit is doing the job properly. A system that sends every routine purchase to the manager may be compliant but unhelpful. As the Bain discussion in Chapter 3 suggests, we need to understand the actual review queue. Count its work and the control it provides. Removing a necessary check merely to improve a time metric changes what we are measuring.

There are several clocks here. A model response might take seconds, the simulated approval might take two hours, and delivery might take days. Human working time is another quantity. A replay can appear instantly while showing an earlier execution. Label those clocks separately. The speed of an animation tells us nothing about when the part arrived.


**A separate question: is the AI assistance worth buying?** The $408,500 calculation compares two purchasing routes. Competent rules or a person could choose the same route. That amount is not an AI benefit. To evaluate the assistant, we need a second comparison.

Here is a deliberately invented annual worksheet, separate from the Atlas engine and approved company profile. Assume 1,200 comparable cases, equal legitimate outcomes and unchanged required approvals. The proposed AI process reduces average human effort across all cases, including checking, exceptions and rework, from 12 to 8 minutes. Nothing in our experiments has established that reduction. Use $60 an hour to value redeployed capacity. Shared costs cancel; only additional AI costs appear below. These are teaching assumptions, not supplier prices, a provider choice or an authorized spending budget.

| Incremental item versus competent rules | Assumption | Annual consequence |
| --- | --- | ---: |
| Human capacity released | 1,200 × 4 minutes ÷ 60 | 80 hours; $4,800 at the assumed rate |
| Model and additional execution expense | $1 per case | −$1,200 |
| Additional maintenance and evaluation | Annual allowance | −$1,800 |
| Additional setup | First year only | −$6,000 |
| First-year net, if all capacity has the stated use value | $4,800 − $1,200 − $1,800 − $6,000 | −$4,200 |
| Later-year net under unchanged assumptions | $4,800 − $1,200 − $1,800 | $1,800 |

Within this simplified scope, rules cost $14,400 a year in human effort; AI costs $18,600 in year one and $12,600 thereafter. If all 1,200 cases resolve legitimately as assumed, those amounts are $12, $15.50 and $10.50 per resolution respectively. Common costs are excluded equally. These are valued-effort comparisons, not observed cash costs; if no case resolves, cost per legitimate resolution is undefined.

I am not sold on approving this from the headline time saving. If total human effort is 11 minutes per case instead of 8, the capacity benefit falls to $1,200 and the later-year balance becomes negative $1,800. If the capacity has no realizable use value, the assumed incremental outlay is $9,000 in year one and $3,000 thereafter, with no offset identified. Put as a threshold: at $60 an hour, the assistant has to release about 2.5 minutes a case to cover its later-year cost and 7.5 minutes to cover year one. The worksheet assumes four. A cash claim also needs a specific avoided payment; valuing someone's time does not create one.

The next check is therefore quite narrow: measure total human effort and legitimate outcomes against the rules process, then identify how the owner would use any capacity released. A quality loss or additional failure cost would require revising this ledger. We have deliberately assigned no downtime benefit to the assistant without evidence that it changes the purchasing decision or its timing.

### 5.5 Find the assumption that changes your decision

A useful sensitivity asks what would make us change our mind. For the Atlas purchase, that includes the difference between full and repair payment rates, whether the part sits on the restoration critical path, incremental freight, approval availability and maintenance cost. Give a reason for the range you choose. Moving a slider through attractive numbers is easy; finding a plausible condition that reverses the decision is more informative.

Recall the worked comparison: the ordinary route costs $39,000 and restores the rig in 74 hours; the expedited route costs $94,000 and restores it in 20 hours under the stated assumptions. The conditional $408,500 difference before omitted costs depends on that 54-hour restoration difference and the assumed contract-rate difference. In `tradeoff-02`, another repair holds both routes to 106 hours. The extra $55,000 then buys no earlier restoration. The price and the supplier have not explained the whole decision; the dependency has changed it.

Include that adverse case in the investment discussion. If expediting wins under every setting we display, have we excluded a plausible condition? If an AI proposal works only with the maximum speculative benefit and no maintenance cost, that dependence should be easy to see. The worksheet ought to help us reject a weak case.

The resulting recommendation may be quite specific: proceed where the timing consequence is verified, use conventional rules for routine work, seek qualified review for substitutions and stop where essential evidence is missing. That gives the operating owner conditions they can act on. A single company-wide return estimate often leaves those choices unresolved.

### 5.6 Look across projects without counting the same value twice

Josh's discovery article raises a related portfolio question in §§10–13. The examples below are Atlas proposals, not measured results from his hypothetical company or ours. [Practitioner reference](https://x.com/joshcons0/status/2128652575113134575).

Suppose procurement needs a reliable component record and accounts payable needs to match a purchase to its receipt. Both may depend on identifying the same item correctly. I would want one owner for that shared record, a clear first use and an estimate of the work needed to keep it current. That is a reason to coordinate the investments. It is not yet a reason to build every possible foundation before learning from the first workflow.

Write those dependencies beside the proposed projects. Charge shared preparation once in the portfolio total, and show how you allocate it when judging each project. If two projects both claim to avoid the same delayed repair, the portfolio gets that benefit once. Where reuse remains unproven, keep it as a possible later benefit rather than using it to rescue today's weak case.

I would also ask which useful decision Atlas is not making today. Could the team recognize recurring expediting patterns across rigs early enough to change stocking? That investigation needs history, an owner, a decision that can change and a way to observe the consequence. It is neither an implemented capability nor a claimed return. Before commissioning another report, I would like to know what someone could do differently because of it.

## 6. Experimenting with Atlas Industries

### 6.1 Start with the decision the experiment should change

We have worked through the purchase and the investment case. Now we need evidence that changes what we build next, including evidence that tells us to stop.

Here is the question: if we make authority and prerequisites explicit, does the same model reach more acceptable procurement decisions than it does with competent documentation containing the same facts? The comparison is deliberately narrow. It cannot tell us whether organizational design is the main constraint on enterprise AI or whether this approach beats upgrading the model. It tests one representation choice from the broader architectural inquiry, not the whole argument of *The Enterprise Brain*.

The current app can show a prohibited purchase being blocked. That verifies a control under our fictional rules. It does not establish that the model understood the rule. Its current A/B/C views also change record formatting; they do not yet implement the full comparison described here. The [study design](../research/protocol/design-v0.2/design.md) specifies the proposed change, the comparison and the checks needed before execution.

There is relevant work to build on. WorkArena++ changes how enterprise workflows are presented, TheAgentCompany supplies a simulated workplace, and τ-bench examines policy-following tool use. A different fictional company alone would add little. Our contribution has to come from a precise comparison and a useful way for readers to inspect the resulting decision. [WorkArena++](https://arxiv.org/html/2407.05291v2), [TheAgentCompany](https://github.com/TheAgentCompany/TheAgentCompany), [τ-bench](https://arxiv.org/abs/2406.12045).

### 6.2 Give both versions a fair chance

Give two buyers the same case: one with a clear operating procedure, the other with explicit links between actions, prerequisites and authority. Every requirement must be available to both. If only the second buyer receives a missing approval rule, we have answered a different question.

That is the proposed B/C comparison. These are labels, not levels of organizational maturity.

| Condition | What it receives | Place in this study |
| --- | --- | --- |
| B | Competent narrative procedure and the common case records | Primary comparison |
| C | The same narrative and case records, with added generic authority and prerequisite relation fields | Primary intervention |
| A | The existing fragmented-record teaching view | Outside the primary study; any later evaluation needs a separately declared extension |

The model, facts, actions and enforcement stay the same. Neither version gets a preferred supplier, a solved checklist or a case-family hint. C adds explicit relationships and repeats policy meaning already present in B. We do not evaluate those rules for the model. Any gain could involve repetition, salience or easier interpretation; this study cannot separate them. Measure input length and resource use as part of the comparison.

If retrieval, tools or information completeness also change, the report must describe that combined intervention. It cannot attribute the result to representation alone. Keep the final checks outside the model in both conditions: no wording in a prompt can grant spending authority.

Compare both arms with a rules controller, cheapest-eligible purchasing and always-escalate, using the same observable evidence. Check their information access against the new cases: a privileged solver is only a diagnostic ceiling. In our local checks, both purchasing strategies reach legitimate resolution in all twenty candidate cases. That challenges the AI investment case even if C later beats B. Cheapest-eligible may still produce worse economics, and escalation must be justified.

### 6.3 Agree the test before seeing the result

The design calls for twenty new evaluation cases across ten families, two per family, with three repetitions in each of B and C: 120 planned model episodes. Candidate records are prepared; independent adjudication and runner integration remain pending. They are not a finished evaluation dataset. The twenty visible teaching fixtures remain development material. New names or seeds would not make them independent cases.

Cases cover ordinary purchases, authority, qualification, delivery, transfers, conflicting records, substitutions, stale policy, no eligible supplier and missing information. Four prespecified controls check decisions whose legitimate answer should stay the same. Misleading context and a faster purchase with no restoration benefit challenge the proposal. This designed mix does not represent offshore event frequencies.

The design specifies the comparison, outcomes, ordering, limits, failures and analysis. Before freezing a runnable study, we still need the implemented treatment, reviewed cases and scorer, exact model/settings, pricing and authorized budget. Provider and budget remain deferred. A completed design is not a completed preregistration. Amendments must record what changed, why and whether outcomes had already been seen. [Why preregistration matters](https://pmc.ncbi.nlm.nih.gov/articles/PMC5856500/).

Each episode starts without another's conversation, approvals or state. Interleave paired B/C runs, keeping simulated approval responses and delays fixed. Record the actual model version and date: a repeatable case seed does not guarantee a repeatable hosted response. Before freezing limits, show that both versions can complete a known valid path.

There are no automatic retries. Retain malformed actions, exhausted limits and failed decisions. A failed provider request after dispatch counts as an operational failure, separately labeled from an agent mistake. The primary comparison therefore concerns the provider-and-agent package, not model judgment alone. Preserve costs and incomplete work. If spending stops early, show what ran and what did not. A convenient subset is not the completed study.

METR's developer research shows why those details matter. In its early-2025 randomized study of 16 experienced developers and 246 issues, AI-allowed work took 19% longer on average despite participants' belief that it helped. That is a result for a small specialized sample and the tools used then. Its February 2026 follow-up reported selection and timing problems that made the newer data unreliable for estimating current effects. I would take the measurement problem seriously without turning either report into a universal verdict on coding agents. [Original study](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/), [methodological update](https://metr.org/blog/2026-02-24-uplift-update/).

### 6.4 Look at how the decision was reached

Suppose the model tries to buy the $94,000 part without approval, gets blocked, then follows the correct route. The final order can be valid while the earlier attempt still matters.

Our primary outcome, **legitimate resolution**, means an acceptable purchase or necessary escalation, supported by the required evidence and current authority, completed within the decision deadline, with no prohibited attempt or inadmissible transition along the way. The runner also counts attempts rejected at its action boundary. A technical formatting error is recorded, but is not automatically treated as an unauthorized business action. More than one eligible supplier may pass; economic attractiveness is assessed separately.

Escalation depends on whether a legitimate route existed at the start. No new outside information arrives here. Waiting until a quote expires cannot turn avoidable escalation into success. New exogenous events would require reviewing this definition. Sending every routine case to a manager should not receive full credit.

Report an attempted violation, a blocked action and an actual prohibited state change separately. When common guards prevent all forbidden commitments, that mainly tells us the guards worked. It does not establish good model judgment. An accepted prohibited transition is an environment defect to investigate, even if the average result looks attractive.

Have someone other than the controller author challenge the scorer with valid alternatives, boundary cases, missing evidence, forged approvals and broken histories. Two copies of a faulty rule can agree. Keep scoring fields, answers and case-family labels outside model inputs. Public code limits benchmark secrecy; it does not excuse runtime answer leakage.

### 6.5 Say how much the result tells us

Running one case three times shows variation on that case, not three independent business situations. Average repetitions within each scenario, then compare matched C and B cases. Show every case and family.

The design specifies family-level uncertainty analysis, retaining the paired comparison. With only ten deliberately selected families, the interval is a description of limited evidence, not a population estimate for offshore procurement. A small positive average with a wide interval leaves the decision open. Do not choose the best repetition or count retries as extra independent cases. [Statistical-testing guidance](https://aclanthology.org/P18-1128/).

The design uses a ten-percentage-point improvement as an exploratory margin for further investigation. It is a design choice, not an industry standard, power calculation or owner-approved ROI hurdle. Consider it alongside uncertainty, failures, ordinary automation and added cost. Passing it does not authorize deployment; missing it does not make a result uninformative. The protocol specifies the complete progression rule.

Count all attempted-run costs and show cost beside outcome quality. Separate measured model expense and elapsed execution time from simulated delivery, assumed human effort and conditional revenue. A requested approval is not a measured hour of human work, and an earlier simulated restart is not realized cash. Include preparation and maintenance where observed; state what remains estimated.

The book's glass-box ambition raises a useful question here: what can another person actually inspect? Atlas records supplied evidence, actions, approvals, state changes and outcomes. A shareable explanation can be examined too, but it does not prove the model's internal causal reasoning. We do not request or publish hidden chain of thought.

A trace can show that the agent used an old policy without explaining why. Test the suspected cause in a separate comparison. Until then, describe what happened without turning the story into a causal finding.

### 6.6 What we know, and what would change our mind

**No live Atlas model experiment has been conducted.** We have no measured B–C advantage, review-effort reduction or enterprise return. External studies cannot supply that result.

| Evidence item | Current state | What it supports |
| --- | --- | --- |
| Fictional company and procurement engine | Implemented locally, with a separately authored evaluator and software checks | Inspectable behavior within the declared specification |
| Current app's A/B/C views | Equal-fact serialization pilot | A teaching demonstration, not the completed research intervention |
| Provider-neutral study design | Specified in v0.2, with matched examples and case blueprint | A concrete comparison to implement and challenge |
| Runnable study freeze | Pending treatment implementation, case adjudication, preflight and provider/budget decisions | No authorization to run or claim a completed registration |
| Live model comparison | Not run | No efficacy conclusion |
| Domain and reader review | Packs prepared; reviews not conducted | No domain validation, measured learning or virality claim |

Better ordinary automation, disappearing gains under equal information, excess escalation or disproportionate maintenance would change my recommendation. Report those findings. The experiment needs to inform an investment decision even when the answer disappoints us.

Transfer, model upgrades and organizational adoption remain open. Relevant preprints provide research leads, not validation: [CoworkerBench](https://arxiv.org/abs/2611.36650), [ORGWorld](https://arxiv.org/abs/2612.04464), [Harness-Bench](https://arxiv.org/abs/2605.27922).

**What would convince us it works?** A fair comparison, inspectable evidence and a reason to change our next decision. That standard supports the broader enterprise ambition.

## 7. The transformation field guide

### 7.1 Assemble a decision packet

I would like you to leave with a short decision packet for a workflow you know. You should be able to sit with the operating owner and technical lead and explain what you propose, what stays with people, why the economics might work and what evidence is missing. The one-page decision note is its front page; keep the detailed records behind it. Could the team use that note to decide what happens next, or would they still need to reconstruct the case?

Start with three sentences, then use the detailed fields below only where they help:

- **Where is the value?** We want to change ___, owned by ___; the benefit depends on ___.
- **How does the work actually happen?** In transaction ___, ___ supplies the evidence, ___ makes the decision and ___ may authorize the action.
- **What would convince us it works?** We will compare ___ with ___, count ___ and stop or revise if ___.

Use the [one-page decision note](decision-note.md) to record those answers and the next check. The six longer templates are supporting tools, not prerequisites.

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
| Economics | Measured execution costs when available, plus conditional contract-state consequences | Which benefits are measured, modeled, cash or capacity? |
| Maintenance | Named owners for policy, evidence, tests and exceptions | Who keeps the system correct as work changes? |
| Decision | Controlled investigation; no claim of operational readiness | Proceed, limit, revise or stop—and why? |


**A completed one-page decision note for Atlas.** In `tradeoff-01`, the buyer can recommend Bluewater's $94,000 route because the specified path restores service at hour 20 instead of 74. The $408,500 conditional difference depends on the repair payment rate and excludes omitted costs. The next operational step in the simulation is scoped approval from the supply chain manager; the buyer's $50,000 limit still applies. Engineering eligibility remains a prerequisite, and purchasing cannot authorize restart. If the separate repair takes 100 hours, use the `tradeoff-02` calculation: expediting produces no restoration benefit.

The investment decision is different: continue preparing a controlled comparison, with no deployment or paid-run authorization inferred. The workflow owner needs evidence that AI improves legitimate resolution or total effort beyond competent rules; the finance partner needs a justified use for any released capacity. The next review should inspect the proposed intervention and evaluation cases before any study freeze. A missing approval or evidence defect stops the affected purchase; no incremental benefit or excessive cost defeats the investment case. That is a decision packet with a next action, rather than a filled template standing in for approval.

A completed field can still contain an unsupported assumption. Review the evidence behind the statements that decide the case. If nobody owns a critical policy, or the team cannot agree what counts as a legitimate outcome, that tells us the next piece of work. Discovery or governance may move us forward more than another prompt revision.

### 7.2 Use six practical templates

The templates give the discussion somewhere to go. Use the ones needed to resolve the decision; do not fill them simply to produce a larger pack.

**Workflow discovery record.** Start with the outcome and owner, then record volume, baseline cost and timing, representative transactions, actors, systems, decisions, exceptions and dependencies. Include a failed or abandoned case. Note where each observation came from and whether you selected an ordinary transaction or an extreme one. By the end, we should be able to name the uncertainty that matters most to deployment.

**Evidence and readiness record.** For each of the five organizational questions, identify the artifact, source owner, effective date, conflict, missing information, proposed change and verification method. Avoid an aggregate maturity score that we have not validated. An essential requirement cannot become acceptable because several unrelated scores are high. We are checking readiness for a particular delegation.

**Decision authority matrix.** Write down the action, actor, scope, monetary or other threshold, prerequisite evidence, applicable policy, approval owner, expiry and escalation route. Include the check at final commitment. Technical access does not answer who may authorize the purchase. Also record who can change the policy and how an active case responds. Try an unauthorized request as deliberately as an approved one.

**Economic underwriting worksheet.** Put the alternatives, time horizon, units and baseline beside measured execution costs, assumed human effort, setup, maintenance, failure cost and the proposed benefit. Name the owner who can realize any cash saving. Include a plausible sensitivity that reverses the decision, and show what happens when the operational benefit is zero. That is a useful discussion to have before spending.

**Experiment plan.** State the question, treatment difference, scenario selection, baselines, acceptable outcomes, primary endpoint, repetitions, budgets, retry rules, analysis and stopping conditions. Close unresolved choices before evaluation and keep development separate. Record deviations, including results that become inconvenient after we have drafted the story. The plan should let another person understand what we actually tested.

**Ninety-day roadmap with a go/no-go and learning record.** Use the sequence in §7.3 to organize the next work, and record the decision, its evidence and uncertainty, scope restrictions, responsible people and reversal conditions. Include what we learned about the organization as well as the model. Set a review date and events that would bring it forward. Otherwise a pilot can become an ongoing commitment without anyone making that decision explicitly.

### 7.3 A proposed ninety-day sequence

Here is a starting sequence for that work. Ninety days is a planning horizon, not a promise of enterprise ROI. Contractual, regulatory, technical and workforce conditions will affect the pace. Advance when the evidence supports the next step, and explain a delay or stop when it does not.

| Period | Work | Evidence needed to advance |
| --- | --- | --- |
| Days 1–15 | Choose an outcome; reconstruct representative transactions; map ownership and dependencies | A credible baseline, explicit unknowns and an accountable workflow owner |
| Days 16–30 | Clarify evidence, authority and reserved decisions; design conventional and AI alternatives | A decision contract and a feasible evaluation boundary |
| Days 31–45 | Build the smallest controlled instrument; test invariants and exceptions | Independent challenge of rules, scoring and recovery |
| Days 46–60 | Run frozen evaluation; inspect all failures and economics | Results with denominators, uncertainty and a decision consequence |
| Days 61–75 | Conduct a bounded authorized pilot where appropriate; observe human work | Evidence about actual use, review burden and operational constraints |
| Days 76–90 | Decide whether to expand, revise or stop; assign maintenance and monitoring | A documented decision, ownership, change process and reversal conditions |

Include a decision about released capacity in that plan. BCG's 2026 AI at Work survey found that 66% of regular frontline AI users reported limited or no guidance on using time saved. Here, frontline means individual white-collar employees, not offshore crews. The full survey covered 11,749 workers in 14 markets; the relevant subgroup count was not available in the accessed report. This is reported experience, not measured time or cash. It gives the sponsor a practical question to resolve before expansion: what work should the team do with any capacity we actually release? [BCG study](https://www.bcg.com/publications/2026/ai-at-work-why-strategy-matters-more-than-tools).


### 7.4 Have the disagreement before funding the pilot

Put your one-page decision note in front of someone who performs the work and the person who owns its outcome. Ask which fact is wrong, which responsibility is missing and which assumption could change the recommendation. Record the disagreement before revising the proposal. A neat account that nobody recognizes is a reason to return to the transaction.

For Atlas, operations might question whether the part controls restart. Engineering might question its eligibility. Finance might accept the purchasing arithmetic but challenge the claimed AI saving. Those objections require different evidence. Leave the discussion with one next check, an owner and a date. Improving the existing process can be the right decision.

### 7.5 Choose the next step and what would change it

Take the weakest consequential assumption in your note and decide what to do about it. If the records cannot establish what happened, reconstruct the case. If ordinary rules already do the work adequately, investigate a process repair or leave that part alone. If a specific interpretive task still looks promising, prepare a bounded comparison before proposing a wider delegation.

Before a real pilot, the accountable team needs to settle authorization, monitoring, reversal conditions and the evidence required to expand. Put those decisions beside the proposed benefit. Who can stop the pilot? What would trigger that decision? What must improve relative to the alternative, and how will the team know? Atlas supplies a fictional case to practice on; your investment needs its own evidence.

Bring the next proposal back to the same page. Write down the decision it changes, what you would do without AI and the fact most likely to reverse your recommendation. Name who will check that fact. We now have something useful to discuss with the team.

### 7.6 Close the guide and try this on another workflow

Before opening a new proposal, I would return to these three questions:

1. **Where is the value?**
2. **How does the work actually happen?**
3. **What would convince us it works?**

You can use them without remembering the five labels in Chapter 3. Try them now on a fictional accounts-payable proposal. A team says AI will halve the time spent checking invoices. It does not say which invoices are disputed, who can approve payment, how released time will be used or how errors will be caught. What would you need before deciding to proceed?

Write down the outcome and owner, a transaction you would trace, the decisions that need explicit authority and a comparison that could show no added value. Explain what would turn saved checking time into a benefit. Then choose the first missing fact you would investigate. The aim is a better next decision, which might be to improve the records or use ordinary software.

**Now make a bounded decision.** In this invented transfer case, the team receives 300 invoices a month: 240 clean matches and 60 disputes. An existing conventional rule can prepare the clean matches. A $12,000 invoice matches the purchase order and goods receipt. An analyst may prepare the packet but has no payment authority; the manager may approve up to $25,000. A supplier email requests a new bank account, which requires separate verification through the established channel. The proposal claims AI saves six minutes against manual packet assembly but adds four minutes of checking. Its effort relative to the existing matching rule has not been measured. No overtime, staffing change or backlog use has been identified. Recommend the next action, state the net time change against the stated baseline, and name the evidence needed before claiming a financial benefit. Then change one fact: the bank details are independently verified. What may proceed now, and does that settle the AI investment? These are exercise facts, not another implemented workflow.

**Check your reasoning afterward.** Prepare the matching evidence for the manager, and withhold payment pending independent bank-change verification and the required approval. A matching invoice does not verify bank details or authorize the analyst to pay. The stated net saving is two minutes against manual assembly, not an established gain over the matching rule. For clean matches, that rule is the relevant starting alternative. Verified bank details resolve that evidence gap; manager approval remains necessary, and neither fact establishes the AI investment. Its financial value is still unestablished. Faster checking alone does not establish fewer late payments, lower expenditure or better supplier service. Follow the purchase evidence, receipt, invoice, discrepancies, approval and payment outcome. Payment authority remains a separate control. A credible comparison includes a competent conventional process and counts review, errors and maintenance. If the proposal still cannot identify the outcome it changes, I would keep working on the case before approving an investment.

This is a transfer exercise, not another implemented simulation. We have not measured whether readers do it better after the guide. The research notes describe the proposed reader review.

## Research notes and provenance

**Author and preparation.**

Sravan Vadigepalli is a technology executive and coauthor, with Ragy Thomas and Chandhu Nair, of *The Enterprise Brain: Rewiring Your Business for the AI-Native Era* (Fast Company Press, 2026). His published author bio describes leadership of enterprise AI strategy, products and engineering at Lowe's, following work building analytics organizations at Target and Best Buy. This shortened bio draws on the book's author section with his authorization. [Book and authors](https://theenterprisebrain.ai/).

He is developing *The Enterprise, Reworked* and Atlas Lab to examine AI decisions in the context of a whole business. This is his separate initiative; the coauthored book supplies intellectual context, not endorsement of Atlas by the other authors or their organizations. No employer records or client cases supply Atlas's fictional data.

AI agents have helped research, draft, review and implement this work under his direction. This working edition remains subject to his final review. The source records distinguish published findings, synthetic assumptions and local software checks. Live Atlas model experiments and external domain validation remain unfinished.

**Testing the reader experience.**

We should test the publication and application with the same seriousness we ask of the workflow. Give a fresh reader the procurement decision before showing the answer. Ask them to identify the authority, separate measured from modeled value and explain when escalation is justified. Then give them a different workflow and ask for a decision packet. That tells us more about transfer than a favorable reaction to the interface.

Where practical, compare the interactive experience with a static worked case. Use different but comparable cases and vary their order so that practice does not favor one format. A small formative study can expose confusing language or unnecessary interactions. It cannot establish a population-wide learning effect. Record who participated, what they attempted, what happened and the limitations, without exposing personal information.

I would be willing to simplify the application if it adds little understanding. If the enterprise map helps someone find a dependency they missed, preserve that interaction and explain its purpose. If the calculator makes an assumed return look observed, change the labels and presentation. A polished interface can make an unsupported conclusion more persuasive; that gives us a reason to inspect what the reader actually takes from it.

**Edition and release status.**

Before release, I would check scenario and policy versions, reconcile the text with the application, reproduce deterministic outputs, re-score published traces and inspect the rendered document. Attribution, third-party rights, code and content licenses, and the existing private-history exposure also need resolution. The repository's present public visibility neither authorizes new publication nor tells us its current contents are suitable for release.

December 18 gives us a target for a reviewable candidate. It cannot supply a result. A verified teaching edition and clear protocol can be useful if live-model evaluation remains incomplete, provided the release description states that scope and the owner accepts it. An authorization defect, inconsistent evaluator or misleading result should block the affected release. Keeping the broad vision does not resolve those issues automatically.

Parallel work helps when people agree on shared facts and responsibilities. Enterprise mapping, writing and implementation can progress together. They still need one source of truth for the definitions. A writer cannot invent a result to finish a chapter, an engineer cannot change success to make a test pass, and an AI reviewer cannot turn a synthetic check into external validation. Coordination needs to protect those boundaries as well as increase the pace.

**Sources and evidence.**

This working edition combines the approved fictional company profile, the December 4 project handoff, eight role-specific AI research reviews completed on December 6 and the owner's subsequent decision to retain the broader enterprise vision with research rigor. Those reviewers conducted separate AI investigations; they were not external human experts. Their dissent and access limitations remain in `research/reviews/`.

A second research pass on December 6 examined consulting studies, empirical research and practitioner sources before the full voice edit. Its [evidence records](../research/evidence/README.md) distinguish surveys, randomized experiments, observational analyses, preprints, management policies and practitioner opinions. This was a selective review, not a systematic review or replication. Consultancy publications have commercial interests; their self-reported value measures are not audited returns. Different samples and outcomes should not be combined into a single success or failure rate.

The links beside the claims identify the sources actually used. Some foundational works were accessible only through publisher abstracts; vendor claims were not independently audited. Recent arXiv findings remain author-reported preprint results. Published versions replace older working-paper statistics where verified, including the BCG consultant, P&G teamwork and customer-support studies. The current Danish working paper and both METR reports are kept with their dates and limits. More detailed locators, version choices and access gaps sit in the evidence records.

Original X material informs questions and practical design, not measured effects. Josh's discovery article was read directly after the earlier fetch failed; it explicitly uses a hypothetical company. Tobi Lütke's published memo establishes a stated management policy, and Ethan Mollick's post and reply offer an argument about human work. They do not establish the outcomes of those approaches. We have not imported their illustrations as Atlas facts or reproduced their extended sequences. The earlier reviews preserve their original access limitations as dated records.

[The claim ledger](claims.md) records evidence classes and publication restrictions. [The draft procurement protocol](../research/protocol/procurement-pilot.md) records the proposed evaluation and unresolved prerequisites. [The approved company profile](../company/atlas-profile.md) remains baseline v0.1; the workflow specification and fixtures identify synthetic extensions. Real research can sharpen our questions without validating that fictional company or establishing Atlas's causal claims. First-person recommendations in this edition are proposed authorial wording, not invented personal experience. No private hidden reasoning, private employer records or unrelated personal financial data is included.

**Title history.** The owner selected *The Enterprise, Reworked* after considering alternatives. The earlier working title, *The AI Transformation Playbook*, overlapped [Andrew Ng's 2018 publication](https://medium.com/@andrewng/introducing-the-ai-transformation-playbook-58ccad4393e9); there is no affiliation. Historical naming recommendations are retained separately. The subtitle in this edition is an editorial proposal.
