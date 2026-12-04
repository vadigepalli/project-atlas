# Atlas Industries (fictional company): AI opportunity map

> Atlas Industries is not a real company. Every number here is a made-up modeling assumption that follows from the fictional P&L in `atlas-profile.md`.

**Status: draft v0.1 for the owner's review.**

## 1. How to read this

Each of the 20 processes in the company profile is scored on three things:

- **Prize:** the yearly profit improvement if AI works well there, in $M. It is a share of a named pool of money, with the assumption shown in section 4.
- **Feasibility (1–5):** how well today's AI fits the task and how obtainable the data is. 5 means the technique is proven and the inputs are text or records Atlas already has.
- **Risk:** what happens when the AI is wrong. High means a wrong answer can reach a rig decision.

**Score = prize × feasibility ÷ 5.** It is a blunt first sort, like a triage nurse's first look; the ranking is meant to be argued with.

The prizes overlap, because several processes draw on the same pool of downtime, so they cannot be added up. A realistic combined figure for everything on this page is roughly $20–25M a year, against $60M of pre-tax income.

## 2. Assumptions added to the company model

These are new fictional figures, needed to size anything. If approved they move into the company profile.

| Assumption | Value | Used for |
| --- | --- | --- |
| Unplanned downtime | About 130 rig-days a year (4% of contracted days), about $54M of lost revenue | Every downtime-related prize |
| Downtime by cause | Repair work itself 35% ($19M); waiting on parts and logistics 30% ($16M); diagnosis and decision delay 20% ($11M); crew and other 15% ($8M) | Splitting the downtime pool |
| Repeat failures | 15% of downtime is a failure Atlas has seen before (about $8M) | Lessons learned |
| Expedite premiums | 8% of the $110M spares spend, about $9M | Supplier trade-offs |
| Spares inventory | $150M held; 15% yearly carrying cost, about $22M | Inventory |
| Disputed billing | 1.5% of revenue disputed (about $20M); a quarter of it lost (about $5M) | Billing |
| Over-maintenance | 10% of the $180M maintenance spend, about $18M | Preventive maintenance |
| Crew premiums | 3% of the $340M crew cost goes on overtime, agency cover and last-minute travel, about $10M | Crew rotation |

## 3. The ranking

| Rank | Process | Function | Kind of AI | Prize $M | Feasibility | Risk | Score |
| ---: | --- | --- | --- | ---: | :---: | --- | ---: |
| 1 | Downtime and exception management | Rig Operations | Decision support, agent | 5.0 | 4 | Medium | 4.0 |
| 2 | Supplier selection and quoting | Supply Chain | Decision support | 4.0 | 4 | Low | 3.2 |
| 3 | Corrective maintenance | Engineering | Search, decision support | 3.0 | 4 | Medium | 2.4 |
| 4 | Daily activity reporting | Rig Operations | Extraction | 2.0 | 5 | Low | 2.0 |
| 5 | Preventive maintenance planning | Engineering | Prediction | 3.0 | 3 | Medium | 1.8 |
| 6 | Failure investigation and lessons learned | Engineering | Search | 1.6 | 5 | Low | 1.6 |
| 7 | Purchase requisition and approval | Supply Chain | Agent workflow | 1.5 | 5 | Low | 1.5 |
| 8 | Inventory and spares | Supply Chain | Record matching, prediction | 2.0 | 3 | Low | 1.2 |
| 9 | Customer billing | Finance | Extraction, checking | 1.5 | 4 | Low | 1.2 |
| 10 | Technical document control | Engineering | Search | 1.0 | 5 | Low | 1.0 |
| 11 | Purchase order management | Supply Chain | Agent workflow | 1.0 | 5 | Low | 1.0 |
| 12 | Condition monitoring | Engineering | Prediction | 2.5 | 2 | Medium | 1.0 |
| 13 | Daily operations planning | Rig Operations | Decision support | 1.5 | 3 | Medium | 0.9 |
| 14 | Crew rotation | Rig Operations | Optimization | 1.5 | 3 | Low | 0.9 |
| 15 | Logistics to the rig | Supply Chain | Optimization | 2.0 | 2 | Low | 0.8 |
| 16 | Accounts payable | Finance | Extraction | 1.0 | 4 | Low | 0.8 |
| 17 | Budgeting and forecasting | Finance | Prediction, drafting | 1.0 | 3 | Low | 0.6 |
| 18 | Month-end close | Finance | Extraction, checking | 1.0 | 3 | Medium | 0.6 |
| 19 | Shift handover | Rig Operations | Summarization | 1.0 | 2 | High | 0.4 |
| 20 | Capital spending approval | Finance | Drafting, checking | 0.5 | 3 | Low | 0.3 |

## 4. How each prize was sized

| Process | Pool of money | Assumed capture | Prize $M |
| --- | --- | --- | ---: |
| Downtime and exception management | $11M decision-delay downtime plus $16M waiting on parts | A quarter of decision delay, plus a tenth of the waiting through earlier escalation | 5.0 |
| Supplier selection and quoting | $9M expedite premiums plus $16M waiting on parts | About 15% of the combined pool by pricing downtime against delivery time properly | 4.0 |
| Corrective maintenance | $11M decision-delay downtime | A quarter, through faster diagnosis and correct parts first time | 3.0 |
| Daily activity reporting | About $2M of re-keying effort onshore | Most of it; also feeds billing | 2.0 |
| Preventive maintenance planning | $18M over-maintenance | About 15% | 3.0 |
| Failure investigation and lessons learned | $8M repeat-failure downtime | 20% | 1.6 |
| Purchase requisition and approval | About $3M of waiting caused by approvals, plus buyer time | Half | 1.5 |
| Inventory and spares | $22M carrying cost | 10% less stock held; also frees about $15M of cash once | 2.0 |
| Customer billing | $5M lost in disputes | 30% | 1.5 |
| Technical document control | About $2.6M of engineer time spent searching | 40% | 1.0 |
| Purchase order management | About $4M of waiting from late deliveries found late | A quarter | 1.0 |
| Condition monitoring | About $11M of downtime with an early warning sign | A quarter | 2.5 |
| Daily operations planning | Part of the $40M onshore support cost | About 4% | 1.5 |
| Crew rotation | $10M crew premiums | 15% | 1.5 |
| Logistics to the rig | $70M logistics cost | 3% | 2.0 |
| Accounts payable | About $1.5M of team effort plus about $0.8M of overpayments | Under half | 1.0 |
| Budgeting and forecasting | Decision quality; hard to price | Nominal | 1.0 |
| Month-end close | Finance team effort | Nominal | 1.0 |
| Shift handover | About $2.7M of downtime linked to lost context | A third | 1.0 |
| Capital spending approval | Analyst effort | Nominal | 0.5 |

## 5. What the ranking says

**The money is in downtime, not in back-office effort.** The top three all attack the same event: a rig stops, and Atlas takes too long to work out what broke, get the part and get approval. Everything in Finance ranks in the bottom half because saving analyst hours is small next to a $412K rig-day.

**The top items form one chain, not three projects.** A failure moves through diagnosis (rank 3), sourcing the part (rank 2), approval (rank 7) and the cross-functional decision that sits over all of it (rank 1). Treated as a single value stream, "failure to fix", it covers all four functions.

**That chain needs each kind of AI in turn.** Diagnosis is a search problem over manuals and past failures. Sourcing is decision support with a computable right answer. Approval is an agent workflow. The overall response is several agents coordinating. One stream gives a natural order for introducing each technique.

**Some processes are not AI-first problems.** Crew rotation and logistics are scheduling problems that a conventional optimizer handles better. Accounts payable has mature automation already. Condition monitoring and preventive maintenance need sensor-based prediction, which is valuable in a real company but hard to simulate credibly in a fictional one.

**Shift handover scores last despite mattering.** It is the one process where a wrong summary reaches the rig floor, and its inputs are verbal. It is a later, careful project.

## 6. Proposed waves

| Wave | Theme | Processes | Why here |
| --- | --- | --- | --- |
| 1 | Failure to fix | Corrective maintenance, lessons learned, technical documents, supplier selection, requisition approval, downtime management | Largest prize, crosses all four functions, right answers can be computed |
| 2 | Report to cash | Daily activity reporting, customer billing, purchase order management, inventory records | High feasibility, low risk, builds the data habits later waves need |
| 3 | Planning | Preventive maintenance, condition monitoring, daily planning, budgeting and forecasting | Needs history that waves 1 and 2 generate |
| Later or not AI | Crew rotation, logistics, accounts payable, close, capital approval, shift handover | Better served by other tools, small prize, or high risk |

## 7. How leadership would react

| Leader | Likely reaction to wave 1 |
| --- | --- |
| CEO | Likes it: "fewer days lost per failure" is a story the board understands |
| CFO | Asks for the cost side. A $5–10M combined prize needs to come in well under that to meet an 18-month payback |
| COO | Accepts it only if the AI recommends and a person decides |
| SVP Engineering | Supports search over manuals and failure history; will want to see sources for every answer |
| VP Supply Chain | The natural sponsor; her team carries most of the manual work in the chain |

## 8. Recommendation

Start with wave 1, entering at **diagnosis**: an engineer facing a failure needs the right manual section and the three most similar past failures. It is the first step of the chain and the simplest technique (search). Sourcing and approval follow as the next builds.
