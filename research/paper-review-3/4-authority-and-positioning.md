# Review 4 of 5: authority and positioning

December 6, 2026. AI desk review, not a human editor or reader study. Line numbers refer to `publication/playbook.md` unless marked "lab". No web search, no edits to existing files, lab not run. Proposed wording carries stances the author must agree with before using.

## 1. Verdict

A peer would say this author is the person who makes you decide the business question first and then makes the AI prove it beats ordinary software at full cost. That position is on the page (33, 35, 446, 461) but is never stated as his thesis, and the title, subtitle and opening do not carry it. Today the honest summary is "a careful method with one sharp idea and no result"; he becomes the person for it when he says it plainly and runs it once.

## 2. Evidence of expertise

**Only someone who has done the work writes these:**

- 243: "'Finance approved it' becomes ambiguous as soon as the quote changes. Recheck the approval when committing the order."
- 373: "An approval that has expired cannot become current merely because it remains in the conversation."
- 441: "A system that sends every routine purchase to the manager may be compliant but unhelpful."
- 437: "If nothing resolves legitimately, the ratio is undefined. Showing zero would turn failure into apparent efficiency."
- 154: "The $110 million spent on spares tells us where to look; it does not tell us what we can save."
- 268: "Without a dated message, even which Tuesday is unresolved."
- 539: "Two copies of a faulty rule can agree."

**A well-read generalist or a model writes these:**

- 88: "Capability covers interpretation, reasoning and generation. The technical environment includes tools, retrieval, memory, state, validation and recovery."
- 183: "Operations wants reliable service and safe execution. Finance cares about cash, cost and capital discipline."
- The six template descriptions (612 to 622), the ninety-day table (630 to 635) and the research digests at 78, 110, 175, 427, 429, 527 and 637.

**Proportion (my estimate, not a measurement):** about a quarter operator-grade, nearly all in §3.3, §4.4 to §4.6 and §5.2 to §5.5; about half competent synthesis; about a quarter research digest and boundary-keeping. Counted: 13% of words sit in paragraphs with an external citation, and 90 of 1,053 sentences carry a disclaimer.

## 3. Positions

**Stances an expert could dispute (keep, sharpen):**

- Rules first: the rules result "leaves the AI proposal with something to prove" (35).
- "A policy file can record a decision. It cannot make that decision legitimate" (92).
- Leave fields "Unknown" (227); contract before prompt, enforcement outside it (369).
- Justified escalation counts as success; routing everything to a manager does not (437, 535).
- "I am not sold on approving this" (461).
- Do not "build every possible foundation before learning from the first workflow" (479). This cuts against platform-first programmes and gets one sentence.
- No aggregate maturity score (614).
- An explanation "does not prove the model's internal causal reasoning" (551), which narrows his own earlier book.

**Honest uncertainty (keep):** no live experiment (11, 557); adjudication pending (35, 517); "we have not measured an AI advantage" (272).

**Avoidable timidity (fix):**

- He never states his own prior. Line 17 calls the book's argument "a starting point to investigate"; line 568 says results "would change my recommendation" without ever giving one.
- 189 to 191 report a mandate-AI-use policy and end on "may lead to different behavior". Would he mandate use?
- 251: "match review to the decision's consequences and uncertainty" is true of everything.
- 547: the ten-point margin is qualified four ways and ends meaning nothing.
- Voice: 31 uses of "I would", 104 of "may", "might" or "could". Rules he clearly holds read as things he might do. Line 13 sets the evidence rule; most paragraphs restate it.

## 4. Signature ideas

Review 03 shows "organizational harness", "access is not authority", same-model-different-harness and synthetic enterprises are taken. These four are not on that list.

| Idea | Claim | Already supported | Add | Strongest objection |
| --- | --- | --- | --- | --- |
| **The two-decision test** | Decide what the business should do, then decide separately whether AI is the better way to do it. | 33, 446, 602 to 604; lab 84 | The name; the opening; a second worked case (promote the invoice case at 666) | Ordinary counterfactual discipline with a label |
| **Make the model beat the rules** | Build the best ordinary-software version first; fund AI only for the increment it wins at full cost. | 35, 513; worksheet at 448 to 463 (year one −$4,200, illustrative) | A live B/C run beside the rules; what the rules cost to build | Rules win in a world generated from rules, with clean facts no real company has; vendor engineering guidance already says "simplest first" |
| **Cost per legitimate outcome** | Divide all attempt cost by decisions that were permitted, evidenced and on time, counting justified escalation and leaving zero undefined. | 437, 459, 533 to 535 | A definition before first use (used at 35, defined at 533); the figure for each baseline | Close to cost-per-success in agent evaluation; "legitimate" is scored by his own rules |
| **The approval belongs to the offer** | An approval names supplier, part, amount, policy version and expiry, and is rechecked at commitment. | 243, 349, 373, 616; lab tests bind and recheck approvals (`tests/domain.test.ts` 64, 78, 109) | One figure of a scoped approval; one blocked stale approval shown in the paper | Standard transaction control, restated |

The critical-path reversal (355; lab 49 to 52) is his best demonstration, not an idea to own: it is constraint thinking and carries no credit line.

## 5. Borrowed versus own

**The author disappears:**

- §1.3 (96 to 102): three paragraphs of scholarship. §5.3 (427 to 429): two surveys in a row; his own question takes one sentence.
- §2.4 (189 to 193) and §3.3 (241 to 247): a survey, a memo and two social posts carry sections where his judgment is the reason to read.
- §3.4 (264): the chapter's organising table is credited to "Josh", first name and a social handle, and again at 300, 477 and 706. The core taxonomy reads as someone else's, casually cited.
- 15, 17, 116, 249, 491, 551 and the byline (5) anchor the work to the coauthored book. With "governor" and "glass-box", it reads as a footnote to a three-author thesis.

**Credit that should stay:** 94 (prior use of the harness term), 100 ("We have not invented organizational simulation"), 495 (existing benchmarks), one sentence of 98, and 710.

## 6. Author note (674 to 680)

It hurts more than it helps. It is third person, credentials first and hedged ("His published author bio describes"). It then says the work "remains subject to his final review", and line 708 adds that first-person recommendations "are proposed authorial wording". An expert concludes the "I" is not yet his.

Proposed, usable only after he has done that review:

> **About this work.** I built Atlas Lab to make one argument checkable: decide the business question first, then make AI earn its place against ordinary rules. Atlas is fictional and open to inspection. No employer records or client cases are in it. AI agents helped me research, draft and build it; I have reviewed every recommendation written in the first person and I stand behind them. No live model experiment has been run. When one is, I will publish it whichever way it comes out.
>
> **About the author.** [One sentence from the published bio, employers exactly as printed there.] Coauthor, with Ragy Thomas and Chandhu Nair, of *The Enterprise Brain* (Fast Company Press, 2026). This is separate work and carries no endorsement from his coauthors or their organisations.

## 7. Five changes, ranked

1. **State the thesis as his.** After 33: "My rule: the business decision comes first and the AI earns its place second. I fund the ordinary-software version until a model beats it on legitimate outcomes at full cost, including the checking it creates. I expect a model to earn that on messy supplier correspondence and to lose on routine purchases. Chapter 6 says what would prove me wrong." (Follows 112 and 266.)
2. **Own the first person.** Delete the sentence at 708; replace 680 with the note above after his review.
3. **Drop the conditional voice.** 227: "Do not fill every field." 413: "Start with this ledger." 547: "I set the bar at ten percentage points before seeing a result. It is my choice, not a standard. Below it, I would not fund the added representation work." State evidence limits once per chapter.
4. **Take the two open positions.** 191: "I would not put AI use in a performance review. I would put the outcome there, and count 'we tried it and the rules were better' as a result." 251: "Put the person where the company commits, not at every step. In Atlas that is one check: the scoped approval at commitment."
5. **Reclaim §3.4 and trim the digests.** Before the table at 264: "The four-way split is [full name]'s ([title, date], §6). My addition is the Atlas column and the rule that one purchase contains all four." Cut §1.3 to two sentences and §5.3 to one survey.

## 8. Risks

- **No run.** A paper about what would convince us contains no model result (557). No edit substitutes for one small live comparison.
- **The headline finding is near-circular.** Rules resolve twenty cases built from the same specification (35). Say so, or an expert will.
- **Agent-run provenance shows.** "The owner" (694, 700, 710), "owner-approved" (547), "December 4 project handoff" and "eight role-specific AI research reviews" (700) read as an agent project with a sponsor. Move them out of the publication.
- **Domain.** Atlas is an offshore driller; the public bio is in another industry, no domain review exists (566) and the paper never says why this industry.
- **False precision on invented numbers:** "$18.046 million" (156), "$1.299 billion" (130).
- **The subtitle** presumes AI adds value; the paper's strongest check says it may not.

## 9. Subtitle candidates

1. *Decide the business first. Make the AI earn its place.*
2. *How to tell whether AI is worth it when ordinary software already works*
3. *A worked case for making AI beat the rules before you fund it*

## 10. What I could not judge

Whether the lab behaves as described (tests read by title, nothing run); offshore-drilling realism; the author's real experience, voice or agreement with any proposed stance; overlap with the earlier book's vocabulary (book and `private/` not read); whether the four ideas are unowned beyond review 03's list; whether cited sources say what the manuscript reports; how human experts or readers would react.
