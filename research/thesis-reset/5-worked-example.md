# The worked example: what should lead the paper

**AI desk review, December 6, 2026.** No reader was consulted; no live model was run. Figures marked *my run* come from running `src/operating/` and `src/domain/` unchanged during this review; they are not yet in `output/`.

## Recommendation

**Lead with "Thirty days on Atlas Meridian":** one rig failure followed from failure to restart, repeated three times, ending in what Atlas should change before the next one. `src/operating/` already computes it.

**Support it with "Two records, one spare":** the stock record nobody can vouch for (`conflicting-records` and `transfer` scenarios). It replaces the supplier message in §3.4.

**Keep the purchase as step one.** The episode's first decision is the same purchase, cloned from `tradeoff-01`: $39,000 or $94,000, a $50,000 limit, and the reversal when another repair holds the rig down.

**Build cost: no new engine.** One script extension, one exhibit, the rewrite.

**One conflict.** The approved profile gives Atlas $1.3B revenue (`company/atlas-profile.md` §2); the intended reader is "under $1B". The draft opening omits revenue; changing the profile is an owner decision.

## Diagnosis

### The two-supplier purchase

- **Small decision, big claim.** A $55,000 difference on one order carries a paper about how a company changes.
- **It reads as a trick question.** The reader must write down "the fact you most need"; the answer (another repair) is withheld, and an outsider cannot know it.
- **No legacy process appears.** Quotes are clean, both suppliers eligible, the limit known. The profile's "where it hurts" column (calls, email, spreadsheets, unreliable stock) is absent.
- **Nothing is left to improve.** Ordinary rules pick the right route in both cases (*my run*), and Exhibit 2 says 20 of 20. The paper opens on a problem its own software already solves, so "the next step" has nowhere to go.
- **Drilling vocabulary first.** Dayrate, repair rate and critical path come before $408,500 means anything.
- **No people.** The profile names five leaders with conflicting goals. The opening has "the buyer".

### The supplier message (§3.4)

- It sits outside the company and the engine; the paper says so.
- Any buyer reads it in seconds; AI looks like a fix for a non-problem.
- It does not touch the lead decision. The one place the paper expects AI to win has no numbers.

### What to keep

Computed numbers. An authority limit a strong business case cannot override. The reversal: the same $55,000 buys 54 hours or none. From the message: an assistant prepares and preserves uncertainty; it does not approve.

## Five candidates

| Candidate | Recognisable | Stakes | Shows legacy | Demonstrable today | Travels | Total |
| --- | :-: | :-: | :-: | :-: | :-: | :-: |
| A. Thirty days on Atlas Meridian | 4 | 4 | 4 | 5 | 4 | 21 |
| B. Two records, one spare | 5 | 3 | 5 | 3 | 5 | 21 |
| C. Where the next dollar goes | 4 | 4 | 2 | 4 | 5 | 19 |
| D. The invoice that does not match | 5 | 2 | 5 | 1 | 5 | 18 |
| E. The daily report that becomes the invoice | 3 | 4 | 5 | 2 | 3 | 17 |

**A. Thirty days on Atlas Meridian.** A component fails and the rig is back in 28 hours, ten of them Atlas's own handoffs and approval. It happens twice more: 84 hours down, $282,000 spent. Before the next failure Atlas can keep a spare, buy ordinary software, add an assistant or change who decides.
- *Legacy problem:* downtime run on calls; urgent requests stall for an approver.
- *Next step:* all four kinds, each priced: spare $39,000; shared queue with ordinary rules $18,000; assistance $12,000; redesign $40,000. Decision 3 adds engineering capacity at $60,000.
- *Exists:* `src/operating/index.ts`, `src/operating-view.ts`, `output/operating/comparison-summary.md`.
- *My run*, existing work changed after the first failure, delivery-critical condition: keep 84 h / $282,000; queue 76 h / $301,000; assistant 76 h / $296,000; redesign 78 h / $326,000; one spare 72 h / $227,000. Another repair controlling: 318 h on every path. No recurrence: 28 h on every path, $94,000 to $138,000.
- *Travels:* wherever an asset stops and several departments must act.

**B. Two records, one spare.** The warehouse sheet says the part is on the shelf. The reservation ledger says it is spoken for. Nobody can say which is right, so Atlas pays more elsewhere or stops and asks.
- *Legacy problem:* "Stock records are unreliable; duplicates across rigs."
- *Next step:* clean-up and ownership, then a reservation check in ordinary software. An assistant can gather evidence; it cannot say which record is true.
- *Exists:* `src/domain/scenarios.ts`. *My run:* `conflicting-records-01` blocks the $34,000 route and buys the confirmed one at $45,000; `-02` has no confirmed route and escalates; `transfer-01` moves Atlas Horizon's spare for $14,000 plus a $25,000 donor allowance; `transfer-02` is blocked.
- *As a lead it needs* a fleet stock register: new engine, new facts.
- *Travels:* best.

**C. Where the next dollar goes.** The COO wants uptime at any price. The CFO wants payback inside 18 months and has debt to pay down. The CEO wants a credible story for the board, not pilots.
- *Legacy problem:* capital cases "inconsistent and hard to compare".
- *Exists:* Decision 3 in `src/operating/`. *My run:* when another repair controls, engineering capacity cuts the third outage from 106 to 66 hours; nothing else moves it.
- *To build:* named leaders' positions in the episode are a fictional extension to label. An 18-month payback cannot be computed: the episode is 720 hours and its specification rules out annual ROI.
- *Verdict:* an argument, not a process. Use it as A's final act.

**D. The invoice that does not match.** Part, invoice and order disagree. Finance sorts it by hand. At month-end the same differences are reconciled again.
- *Next step:* three-way matching in ordinary software; an assistant might classify exceptions.
- *Exists:* the map only (`fin-payables`, `fin-close` in `src/content/enterprise.ts`). The episode settles invoices at commitment, so nothing can mismatch.
- *To build:* a new engine and invented volumes, tolerances and error rates.

**E. The daily report that becomes the invoice.** Each rig files a free-text daily report. Onshore re-keys it into the monthly invoice. The same down-day bills at 90% or 50% of $412,000 depending on classification, and customers dispute it.
- *Exists:* the map (`ops-reporting`, `fin-billing`) and rate arithmetic (`src/economics.ts`). No billing engine.
- *Travels:* less well; classification is drilling-specific.

Not scored: maintenance planning. `company/enterprise-model.md` supplies no failure probabilities or intervals; an example would invent them.

## Why A, with B

Only A shows a legacy process as a number (ten of 28 hours), prices every kind of next step, and lets each one lose. A's cheapest fix is a spare, and the episode's inventory ledger is always right. Atlas's is not; B shows why clean-up comes first.

Limits. Handoff hours and setup costs are teaching assumptions; present costs, never an AI benefit. Three failures in thirty days is a device. The spare has no holding cost in the model. It is still a rig.

## What has to be built

1. Extend `scripts/run-operating.ts` to export the "change after the first failure" paths. `compareDesigns` runs only the three presets.
2. One exhibit: where the 28 hours go. Receipts carry `processingHours`, `componentReadyHours` and `restorationHours`; the approval delay needs its own field.
3. Editorial: new opening; §4.4 becomes step one; §3.4 uses B; drop the quiz and scenario IDs from the opening.

## The opening, drafted (248 words)

> Atlas Industries is a company we made up. It owns twelve offshore drilling rigs and rents them, with crews, to energy producers. About 3,200 people work there. It earns money when a rig is working and loses it when a rig is down.
>
> Atlas runs the way many established companies run. When a rig reports a failure, people onshore pull engineering, supply chain and contracts onto calls. Orders are tracked by email and spreadsheet. Stock records are unreliable.
>
> Suppose a component fails on the rig Atlas Meridian. A $39,000 part gets the rig back in 82 hours. A $94,000 part does it in 28. Atlas buys the faster one. Look inside those 28 hours. Twelve belong to the supplier and the freight. Six are installation. Ten are Atlas itself: eight hours of handoffs between departments, then two waiting for a manager, because the buyer may only spend $50,000.
>
> Suppose it happens twice more in the same thirty days. That is 84 hours down and $282,000 in parts.
>
> What should Atlas change before the next failure? It could keep a $39,000 spare. It could spend $18,000 on ordinary software that puts everyone on one queue. It could spend $12,000 setting up an AI assistant to prepare the paperwork. It could spend $40,000 reorganizing who decides.
>
> This guide works through that choice with you. Each option pays off under some conditions. When a different repair is what keeps the rig down, none of them brings it back an hour sooner.

Figure sources:
- Twelve rigs, 3,200 people, calls, email and spreadsheet, unreliable stock: `company/atlas-profile.md` §1, §4.
- $39,000, $94,000, $50,000, supplier 4 + 8 h, installation 6 h, handoffs 8 h, approval 2 h, $18,000, $12,000, $40,000: `company/operating-episode.md`.
- 28 h, 82 h, 84 h, $282,000, 318 h for all three designs: `output/operating/comparison-summary.md`. "None of them" for queue and spare: *my run*.
