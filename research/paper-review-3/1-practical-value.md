# Review 1 of 5: is it practical and valuable to its reader?

6 December 2026. AI desk review, read as a sceptical senior operator. Read in full: `publication/playbook.md` (15,709 words) and `publication/operating-lab.md` (cited as OL), plus `publication/decision-note.md`, the six templates in `src/content/enterprise.ts` and the three earlier reviews named in the brief. Findings already raised and fixed are not repeated. Line numbers are for today's `playbook.md`.

Every Atlas figure is synthetic and none is treated as evidence. "My arithmetic" means a figure derived from the manuscript's own illustrative assumptions, not checked against the engine. I did not run the app.

## 1. Verdict

Yes, in a narrow way: the reader would start asking three things of every AI proposal (what is the gain over the best non-AI fix, is the step being sped up the one that holds up the business result, and what is total human effort once checking is counted) and could run the §4.8 working session on one workflow. They would not change how they run a portfolio, because the text works on one workflow at a time and never shows how to screen thirty proposals or how to test an AI option in a company that has no simulator. The useful material is real, but its numbers start 7,157 words in and are diluted by caveats and project status that serve the author's record more than the reader's decision.

## 2. Section by section

| Section (lines) | Mark | Why |
| --- | --- | --- |
| Front matter (7–17) | Too long | 261 words of status, evidence rules and the earlier book before any content. L11 addresses "a business owner and delivery lead", not the senior AI leader. |
| Executive perspective and takeaways (19–45) | Earns its place | L23 and L33 are the best hook. L25–27 give away the answer; L35 is project status. |
| How to use (47–66) | Too long | 394 words; the "Evidence boundary" column is for an auditor. |
| 1.1 | Earns its place | L76, L82. |
| 1.2, 1.4 | Too long | L90 and L112 change behaviour; L92–94 are terminology and credit. |
| 1.3, 1.5 | Generic / off-target | Lineage; only L102 is usable. 1.5 is about the author's contribution. |
| 2.1–2.2 | Too long | L154–158 earn their place. Of the 15 P&L rows, only the spares line is used again. |
| 2.3–2.5 | Mixed | L177, L187 and L195 earn their place; L175, L189 and L193 are loosely attached citations; §2.5 needs two sentences. |
| 2.6 | Missing something | L207 lists seven ranking criteria and ranks nothing. |
| 3.1–3.4 | Earns its place, diluted | L223, L227, L239, L243, L251, L257–272. L225, L245, L247 and L249 interrupt. |
| 3.5–3.6 | Generic but short | L288 discusses the author's vocabulary. |
| 4.1–4.4 | Earns its place | Strongest stretch; §4.4 lacks a break-even. |
| 4.5–4.7 | Thin | §4.6 describes a decision contract and shows none. |
| 4.8 | Earns its place | Best Monday content, at word 8,197. |
| 5.1–5.4 | Earns its place | L425; worksheet L446–463. L409 and L439 are weak links. |
| 5.5–5.6 | Too long / thin | L469 repeats §4.4. §5.6 is the only portfolio material (236 words). |
| 6 | Missing something | 1,685 words, mostly the status of an unrun study; transferable checks are buried. |
| 7.1 | Earns its place | Overlapping artefact names. |
| 7.2–7.3 | Missing something | Six templates described, none linked. Days 31–60 presume an instrument the reader lacks. |
| 7.4–7.6 | Earns its place | Exercise flaws in part 6. |
| Research notes | Too long | L682–696 are release planning. |
| Operating lab | Useful only with the app | Prediction prompts work on paper; no worked numbers in the text. |

## 3. Five changes, ranked

**1. Put the whole reversal on page one and stop giving the answer away.** L23–27, L336–357.
Current: "Before continuing, write down the fact you most need to know", then two sentences later, "is another repair holding it up anyway?"
Problem: the exercise is answered before the reader can do it, and again at L82, so L357 ("Did you ask about the other repair?") has nothing left to reveal. The numbers sit at word 7,157.
Rewrite, after the question and a visible break: "Case one: nothing else holds up the rig. The faster part restores service 54 hours earlier, worth $463,500 under the illustrative contract against $55,000 extra. Case two: another repair takes 100 hours. Both routes restore at hour 106 and the $55,000 buys nothing. Same suppliers, same prices, opposite answer. In both, the buyer's $50,000 limit means someone else approves. In neither have we said anything about AI." §4.4 becomes the derivation, without the second quiz.

**2. Say how to run the test without a simulator.** L632–633; experiment template.
Current: "Build the smallest controlled instrument; test invariants and exceptions."
Problem: Atlas can compute an acceptable outcome because it is fictional. The text never says where a real company gets cases with known acceptable outcomes (L306 only says a set is needed). The reader stops at day 31.
Add one paragraph: take closed transactions, including exceptions and reversals; have the workflow owner and a specialist record acceptable outcomes before anyone sees system output; run the current process, the rules fix and the AI option on the same cases with no real commitments; count acceptable outcomes, blocked attempts and total human minutes. Say that this is easy in Atlas only because Atlas is invented.

**3. Give thresholds, not two endpoints.** L355, L461.
Current: "Buying the part faster changes no restoration time and still costs $55,000 more."
Problem: the reader sees a 4-hour case and a 100-hour case; the operating question is how sure one must be. My arithmetic, illustrative: an hour of earlier restoration is worth about $8,583 ($206,000 ÷ 24), so the premium pays only if expediting gains more than about 6.4 hours, which means the other repair must end before about hour 61.6. In §5.4, break-even is 2.5 minutes saved per case in later years and 7.5 in year one. This also supplies the missing link between the two ledgers: an hour the assistant takes off the commitment is worth $8,583 in `tradeoff-01` and nothing in `tradeoff-02`. OL50–51 states the rule in one line; it belongs in §4.4.

**4. One ladder of artefacts, named once, and supplied.** L45, L369, L399, L574–584, L608–622, OL121.
Current names: "one page", "short note", "decision contract", "decision packet", "one-page decision note", "six longer templates", "go/no-go and learning record", "decision brief".
Problem: eight names for overlapping documents. The decision contract is the exit evidence for days 16–30 (L631) and has no template. Only `decision-note.md` is linked (L584); the six templates live in the app. The completed Atlas note (L602–604) does not follow the blank's form.
Restructure: three artefacts. Decision note (should we look at this?), decision contract (what may the system do?), evidence record (economics, test, go/no-go). Print the note filled in for Atlas in the blank's exact form. Replace §7.2's prose with a table of links.

**5. Recast Chapter 6 as checks to demand of any pilot; add a proposal screen.** L485–570, L207.
Current: "Candidate records are prepared; independent adjudication and runner integration remain pending."
Problem: this reader judges other people's pilots; they do not run this study.
Restructure: lead with the eight checks already in the chapter: same information in both arms (L499); a rules baseline (L513); cases fixed before results (L517–521); failures kept, no silent retries (L525); attempts counted, not only the final state (L531–537); someone else challenges the scorer (L539); repetitions are not new cases (L543); a threshold set in advance (L547). Atlas becomes the worked example; the status table (L559–566) moves to the notes. In §2.6, replace the criteria list with five screening questions and the answer that sends a proposal back, drawn from L154, L425, L461 and L668.

## 4. What to cut

| Cut or move | Words saved (approx.) |
| --- | ---: |
| Front matter L9–17, to four sentences | 180 |
| L35 to Chapter 6; "How to use" to 150 words | 330 |
| §1.3 except L102; L94; §1.5 folded into §6.1 | 330 |
| Unused P&L rows; §2.5 to two sentences | 220 |
| Citations L175, L189, L193, L247, L249, L409, L439 | 460 |
| Internal notes L225, L245, L288, L363; recap L469 | 330 |
| Chapter 6 status and protocol detail | 750 |
| §7.2 prose, replaced by links | 270 |
| Research notes L682–696, out of the reader edition | 400 |
| **Total** | **about 3,300 (21%)** |

## 5. Strong; do not touch

- L33: two decisions kept separate.
- L154–156: an expense line shows where to look; a sensitivity is not a gain.
- L227, L239, L243: "unknown" as a valid answer; access versus authority versus responsibility; approval tied to one supplier, amount and policy version.
- §3.4 table and supplier message; §4.2 table and its "Failure to examine" column; L326.
- §4.4 table, arithmetic and L349.
- §4.8 table and the fill-in note at L399.
- L425, L437 and the worksheet at L446–463, including "I am not sold" (L461).
- §7.4, and the bank-account twist in §7.6.

## 6. Could the reader apply it alone?

| Item | Usable alone? | Where they get stuck |
| --- | --- | --- |
| Urgent-part case | Yes, as a habit | Their business has no dayrate. L41 allows a non-cash outcome; no example values one. |
| Decision packet (L586–599) | Partly | The Atlas column gives categories, not values; L602 does that job. Twelve fields overlap the one-page note. |
| Six templates | Not from the manuscript | Unlinked. In the app, the authority matrix and economic worksheet are usable as they are; the experiment plan assumes simulator terms ("independent oracle checks"). Typo "and$10.50". |
| Ninety-day sequence | Days 1–30 | Days 31–60 (change 2). No roles or effort per phase. L419 makes AI carry its discovery cost; the method does not cost itself. |
| Accounts-payable exercise | Mostly | Two decisions are tangled: pay this invoice, and fund the AI. The 240/60 split is never used; if the rule handles the 240, the stated saving covers at most 60 disputes, two hours a month (my arithmetic). "Halve" (L662) has no baseline time to test against. The answer sits directly under the question. |
| Operating lab | Only with the app | Decision 2's choices are not listed (OL66). |

## 7. Subtitle

Do not keep "Working through a business to find where AI adds value" unchanged. It is plain and unpromotional, but "find where AI adds value" presupposes a finding the text does not have: ordinary rules resolve all twenty candidate cases (L35) and no live run exists (L557). The title promises a reworked enterprise while the text reworks one purchase, so the subtitle must set the scale; "a business" does not.

1. **Tracing one decision through a business before paying for AI.** Best: names the unit, the method and the stance. Undersells the enterprise map.
2. **A worked case for deciding where AI earns its cost, and where ordinary software is enough.** Most accurate; long.
3. **Where the value is, how the work happens, and what would prove AI helps.** Carries the three questions; abstract out of context.

Smallest acceptable edit to the current one: "Working through one business decision to see whether AI earns its cost".

## 8. What I could not judge

- Whether a human reader is put off or reassured by the caveats. I can count them, not feel them.
- Whether the worksheet's scale (80 hours a year, $6,000 setup, illustrative) reads as clean arithmetic or as too small to take seriously.
- Reading time, layout, and whether the exercise answer is separated from its question when rendered.
- The app itself, and whether the drilling details are plausible to that industry.
- Whether any subtitle sounds right aloud or sells.
