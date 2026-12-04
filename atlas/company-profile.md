# Atlas Industries (fictional company): profile

> **Atlas Industries is not a real company.** It is an invented offshore drilling contractor used as a test bed for applied AI work. Every person, rig, customer, contract and number here is made up. It is not based on, and does not describe, any single real company; any resemblance to a real business or person is coincidental.

**Status: v0.1, approved by the owner on 2026-11-30.**

## 1. The business in one paragraph

Atlas owns 12 offshore drilling rigs and rents them, with crews, to oil and gas producers under contracts that pay a fixed rate per day (the dayrate). Atlas does not own any oil. It makes money when a rig is on contract and working, and loses it when a rig is idle or broken down, because most of its costs (crew, maintenance, debt) continue either way. Think of an airline that owns very expensive planes: the whole game is keeping them flying and full.

- Company name: Atlas Industries (fictional)
- Headquarters: Houston (fictional). Founded 1987 (fictional). Publicly traded (fictional, no real ticker).
- Fleet: 8 deepwater drillships, 4 harsh-environment semisubmersibles.
- Regions: US Gulf, Brazil, West Africa, North Sea, Australia.
- People: about 3,200 employees and contractors.
- Customers: 8 major energy producers. Contract backlog: about $3.4B.

## 2. P&L (FY2026, $M)

| Line | $M | Note |
| --- | ---: | --- |
| Revenue | 1,300 | 12 rigs × 365 days × 72% utilization ≈ 3,154 working days at about $412K a day |
| Crew and offshore personnel | (340) | |
| Maintenance and repair | (180) | |
| Spares, supplies and consumables | (110) | |
| Logistics (helicopters, supply vessels, freight) | (70) | |
| Insurance and other rig costs | (50) | |
| Onshore operations support | (40) | |
| **Operating and maintenance costs** | **(790)** | |
| General and administrative | (80) | |
| **EBITDA** | **430** | 33% margin |
| Depreciation | (220) | |
| **Operating income** | **210** | |
| Net interest | (150) | $1.8B of debt |
| Tax | (15) | |
| **Net income** | **45** | 3.5% margin |

What this P&L says to leadership:

- **One rig-day of downtime costs about $412K of revenue**, and almost none of the cost goes away.
- **One point of fleet utilization is about $18M of revenue**, against only $60M of pre-tax income. Small operational gains move profit a lot.
- Debt takes $150M a year, so cash and capital spending are watched closely. Any AI investment has to compete with debt paydown.

## 3. The four functions in focus

Atlas has nine functions. Four are modeled in detail first; the rest (Commercial, People, Safety, Technology, Legal) exist as stubs until an experiment needs them.

| Function | Leader | People | What it is for |
| --- | --- | ---: | --- |
| Rig Operations | COO | 2,200 | Runs the rigs and delivers the contracted service every day |
| Engineering and Maintenance | SVP Engineering | 350 | Keeps equipment working and decides what gets fixed, when |
| Supply Chain | VP Supply Chain | 100 | Buys, stores and ships parts and services to the rigs |
| Finance | CFO | 100 | Budgets, pays, bills, closes the books, manages cash and debt |

## 4. Processes

### Rig Operations

| Process | How it works today | Where it hurts |
| --- | --- | --- |
| Daily operations planning | Rig manager plans the next 24 hours with the customer's representative | Plans change constantly; onshore finds out late |
| Shift handover | Outgoing crew briefs incoming crew, on paper and verbally | Context is lost between shifts |
| Daily activity reporting | Rig files a daily report that drives billing and performance numbers | Manual, free-text, re-keyed onshore |
| Downtime and exception management | Rig reports a problem; onshore assembles engineering, supply chain and contracts on calls | Slow to get the right people and facts together |
| Crew rotation | Crews rotate on and off every few weeks, each role needing valid certifications | Last-minute gaps; certification checks are manual |

### Engineering and Maintenance

| Process | How it works today | Where it hurts |
| --- | --- | --- |
| Preventive maintenance planning | Scheduled work from the maintenance system, by calendar or running hours | Over-maintains some equipment, misses others |
| Corrective maintenance | A failure raises a work order; an engineer diagnoses and specifies parts | Diagnosis depends on a few experienced people |
| Failure investigation | Root-cause report after significant failures | Lessons stay in reports nobody searches |
| Condition monitoring | Sensor data reviewed by onshore engineers | Too many alerts, little prioritization |
| Technical document control | Manuals, drawings and procedures kept per rig | Multiple versions; hard to find the current one |

### Supply Chain

| Process | How it works today | Where it hurts |
| --- | --- | --- |
| Purchase requisition and approval | Requester raises a request; approvals depend on amount and budget | Urgent requests stall waiting for the right approver |
| Supplier selection and quoting | Buyer requests quotes, compares price, lead time and qualification | Trade-off of cost against downtime is made by gut feel |
| Purchase order management | Order placed, tracked by email and spreadsheet | Late deliveries discovered late |
| Inventory and spares | Each rig and warehouse holds critical spares | Stock records are unreliable; duplicates across rigs |
| Logistics to the rig | Parts move by freight, customs, supply vessel or helicopter | Many handoffs; customs delays |

### Finance

| Process | How it works today | Where it hurts |
| --- | --- | --- |
| Budgeting and forecasting | Annual budget by rig and function, monthly reforecast | Forecasts lag what operations already knows |
| Customer billing | Monthly invoice built from daily reports and contract terms | Disputes over downtime classification |
| Accounts payable | Invoice matched to order and receipt, then paid | Mismatches handled by hand |
| Capital spending approval | Business case reviewed against a tight capital budget | Cases are inconsistent and hard to compare |
| Month-end close | Books closed and reported to leadership | Manual reconciliations across systems |

## 5. Leadership

| Role | Name | Cares most about | Measured on | View of AI |
| --- | --- | --- | --- | --- |
| CEO | Margaret Okafor | Paying down debt while keeping rigs contracted | Free cash flow, backlog | Wants a credible story for the board, not pilots |
| COO | James Mitchell | Rigs working safely every day | Utilization, uptime, safety record | Wary of anything that touches rig decisions |
| CFO | David Lindqvist | Cash, cost and debt covenants | EBITDA, cash, capital spend | Skeptical; wants payback inside 18 months |
| SVP Engineering | Anil Mehta | Equipment reliability | Unplanned downtime, maintenance cost | Trusts data, distrusts black boxes |
| VP Supply Chain | Sarah Chen | Parts on time at a fair price | Savings, on-time delivery | Keen; her team is buried in manual work |

The built-in tensions: the COO wants uptime at any price, the CFO wants cost held, Engineering wants time to fix things properly, and Supply Chain is judged on savings while being asked to expedite. Most cross-functional decisions at Atlas are an argument between these goals.
