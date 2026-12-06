# Review 3 of 5: voice and tone

December 6, 2026. AI desk review of `publication/playbook.md` (13,433 prose words, 1,030 sentences, 202 paragraphs of three or more sentences, with tables, code and citation links removed) and `publication/operating-lab.md` (1,996 prose words). Counts come from regex scripts, accurate to about 5%. L-numbers are file lines in the current text.

## Verdict

The stock AI vocabulary and the em dashes are gone. What is left is structural. The text reads as written to survive review: most claims carry a denial, the sentences are all one length, and "I" mostly introduces an instruction. It is clean, careful, and could have been written by anyone. A pattern edit will fix most of it.

## 1. Measured audit

| Tell | Count | Example |
| --- | --- | --- |
| "X, not Y" family (inverted "not X, but Y") | 88: 43 ", not Y" tails, 17 "X; it does not Y", 28 "X. It cannot Y" pairs. One per 150 words | L156 "That is a sensitivity, not an achievable gain we have identified." |
| Label sentence "This/That/These is X, not Y" | 23; in 10 of 13 study paragraphs, a variant in two more | L247 "That is a practitioner argument, not a measured result." |
| Denial of a reading nobody would form (my judgment) | At least 11: L51, 100, 328, 351, 385, 448, 501, 519, 626, 666, 670 | L51 "These are suggested reading routes, not measured completion times." |
| Sentences with a negator | 226 (22%); Chapter 6, 37% | |
| Paragraph ends on a denial or limit | 72 of 202 (36%) | L433 |
| Paragraph ends on a tidy closer of 12 words or fewer | 75 (37%); either kind, 123 (61%) | L322 "Discovery should help us choose among them." |
| Contractions | 4, all "Let's"; 125 uncontracted negatives | |
| Generic subject plus modal | 64; all modals 320 (24 per 1,000): can 101, would 78, may 51 | L199 "A validated claim needs evidence suited to what it says." |
| Matched sentences in a row | 13 runs of three; 18 runs of four or more 4–11-word sentences | L128, L187, L365 |
| Comma lists | 131 sentences (13%): 58 triads, 73 longer | L620 |
| Questions | 87 (6.6 per 1,000); Chapter 3, 19% of sentences; 10 paragraphs hold three or more | L215 |
| Opens "This is / That is / It is / These are" | 63 | |
| Stage directions | "Before …," 16, "Here is/are" 8, "Suppose" 6, "Let's" 4; the bolded three questions 12 times | |
| Repeated words | still 36, useful 30, establish 30, separate 30, legitimate 21 | L668 |
| Punctuation per 1,000 words | Em dash 0 in prose (one in a table, L599); semicolon 4.1; colon 4.0, about half reveals | L98 "that distinction matters:" |
| Hedge stacks | 9 flagged, about 5 real | L473 |
| Project vocabulary | "the owner" (L694, 700, 710), fixtures, adjudication, freeze, runner, preflight, `tradeoff-01/02` ×7 | L517 |
| Listed words and signposts | genuinely, truly, crucial, landscape, leverage, robust, seamless, delve, navigate, unlock, journey, "In this section", "As we will see": 0. "actually" 14 | |

Also: "we" has three referents (author and reader; the project team; Atlas staff, L27 "our buyer"). The document has five names for itself.

## 2. Rhythm

Mean sentence length is 13.0 words (SD 6.1). Chapter means run from 12.0 to 14.1, SDs from 5.4 to 6.9. 81% of sentences have 5 to 19 words; 5% reach 25. No chapter sounds different from another. Paragraphs match: chapter means of 4.1 to 5.2 sentences, with 62–77% of paragraphs at four to six.

- **Study paragraph** (all 13): source and sample, numbers, a "That is / This was" limit sentence, link.
- **Section opening**: nine sections open on "Suppose" or a question; four of six in Chapter 3.
- **Roll call**: one short sentence per function or case (L179, eight in a row; L183, L304, L361).

## 3. Twenty worst passages

Rewrites keep meaning and labels, and leave negatives uncontracted (see section 9).

1. **L11** "We will work through a procurement decision inside a fictional enterprise, examine the research, and use practical templates…" Agenda triad. → "We take one purchase inside a fictional company and follow it until we know what to change. Then you do the same for your own workflow, using the research, templates and lab."
2. **L35** "Ordinary rules reach a legitimate resolution in all twenty new candidate cases…" Best result, protocol wording. → "Ordinary rules reached an acceptable outcome in all twenty new candidate cases under Atlas's simulation rules: thirteen purchases, seven justified escalations. Nobody independent has checked the cases yet, and acceptable does not mean cheapest."
3. **L45** "Put three things on it: the outcome you want to change, its owner and what it depends on; …" Nested triads. → "Put three things on it. What you want to change, who owns it, what it depends on. One real transaction: records, decisions, people. The best alternative, and the evidence that would make you stop."
4. **L78** "It measured operating output; it did not establish equivalent savings or autonomous resolution." Label template. → "It measured output per hour. It did not show equivalent savings, or issues resolved without a person."
5. **L88** "The technical environment includes tools, retrieval, memory, state, validation and recovery." Lists, no actor. → "The technical environment: what tools, retrieval, memory and state the model has, and what validates its output and recovers from errors."
6. **L100** "We have not invented organizational simulation." Unprompted denial. → "Simulating an organization is not our idea. We are trying to add one case where a reader can see the decision, its controls and the AI test together."
7. **L118** "Both are more useful than a demonstration whose success has no consequence for the decision." Moral after a matched pair. → "An unclear answer may show what to look at next. A no may mean we stop. I would take either over a demo that works and changes nothing we decide."
8. **L128** "A rig can be available without contracted work." One mould, three times. → "Three things have to line up: a customer who wants the rig, a rig that is free, and a contract paying the rate for the rig's state. Any one can be missing."
9. **L183** "Operations wants reliable service and safe execution." Roll call. → "Ask Atlas's four fictional leaders about this purchase and you get four answers. Operations wants the rig back, safely. Finance is watching cash and cost. …"
10. **L201** "Independent domain challenge can examine whether the case is plausible." A noun phrase doing a person's work. → "Someone who knows the domain has to say whether the case is plausible."
11. **L203** "This distinction lets us use enterprise breadth without overstating depth." Slogan. → "The map is wide and most of it is shallow. We can use it if we say which parts are which."
12. **L249** "Model confidence, measured reliability and spending authority answer different questions." Aphorism. → "How sure the model sounds, how often it has been measured right, and whether the buyer may spend $94,000 are three separate questions."
13. **L270** "The assistant's proposed contribution is preparing an accurate account of incomplete correspondence, with uncertainty preserved." Nobody acts. → "I am proposing that the assistant report accurately what the supplier wrote and leave the gaps showing."
14. **L361** "The routine case establishes ordinary legitimate completion." Protocol nouns. → "The routine case is a plain purchase that should go through."
15. **L433** "Our fictional return cannot stand in for yours." Sermon. → "Ask the same question of your own business, with your own evidence. Atlas's return is fictional and says nothing about yours."
16. **L473** "A single company-wide return estimate often leaves those choices unresolved." Hedged general truth. → "The recommendation can be specific: … One company-wide return figure usually does not tell the owner which of those to do."
17. **L533** "with no prohibited attempt or inadmissible transition along the way" Protocol pasted in. → "A case counts only if four things hold: an acceptable purchase or a necessary escalation; current evidence and approval; done before the deadline; no attempt at a prohibited action or forbidden state change."
18. **L547** "It is a design choice, not an industry standard, power calculation or owner-approved ROI hurdle." Three denials; project talk. → "Ten points is the design's own choice. No industry standard or power calculation produced it, and nobody has approved it as a return hurdle."
19. **L668** "Its financial value is still unestablished." "Establish" four times in one paragraph. → "Neither fact tells us the AI is worth buying. Its financial value is still unknown."
20. **L696** "A writer cannot invent a result to finish a chapter…" Rules for drafting agents, left in the reader's text. → "Three rules apply to everyone on this, agents included: no invented result to finish a chapter, no redefining success so a test passes, no calling an AI review of a synthetic check external validation."

## 4. Where the voice is right

- L461 "I am not sold on approving this from the headline time saving. If total human effort is 11 minutes per case instead of 8, the capacity benefit falls to $1,200 and the later-year balance becomes negative $1,800."
- L154 "Before applying a saving percentage to the budget, show me which decisions would change."
- L355 "If another repair determines the restart, we have paid for speed without bringing service forward."
- L243 "“Finance approved it” becomes ambiguous as soon as the quote changes."
- L539 "Two copies of a faulty rule can agree."

Each states a position or consequence, ties it to a number or a named thing, and stops.

## 5. First person

"I" appears 43 times: 30 "I would", 9 "I want". Earned: L461, L92 ("I find the term useful up to a point"), L116, L154, L688. Decorative: L379 (three "I would examine" lists), L266, L288, L332, L479, L576, L656; "I want" at L21, L55, L203.

There is no "I think", "I expect" or "I suspect", and no mistake or surprise. Positions a reader would want:

- Chapter 6: one "I" in 1,460 words, and no prediction for the B/C run. L568 says what "would change my recommendation" without stating it.
- L35: rules handle all twenty cases. What does he conclude?
- L189–191: no view on mandating AI use.
- L17: what would he retract from the book if ordinary software wins?

L708 calls the first person "proposed authorial wording". Either he signs each "I" and that sentence goes, or it stays and undercuts all 43. The notes also switch from "He is developing" (L678) to "I would be willing" (L688).

## 6. Manuscript and companion

Same drafting hand: mean sentence 12.0 words (SD 6.0), no contractions, 41% of paragraphs ending on a denial. The companion reads more like a workbook: "we" at 6.5 per 1,000 against 11, three real "I" sentences (L9, L33, L105), nine bold scaffold labels. It has the classic form at L60, "The relevant lesson is not always to expedite or always to buy cheaply. It is to know…", and triple denials at L123 and L131, where the author also appears in the third person. Its opening is better than the manuscript's: L11 "We can make one team faster and still leave the company waiting."

## 7. Style sheet

1. **State a limit once, as a fact about the source, in the sentence that introduces it.** Bad: L247 "That is a practitioner argument, not a measured result." Good: L527 "That is a result for a small specialized sample and the tools used then."
2. **Deny only what a reader would assume.** Bad: L51. Good: L11 "We have not conducted live AI experiments in Atlas."
3. **End on a consequence or an action.** Bad: L183 "Those differences belong in the discussion." Good: L82 "Otherwise the order can arrive sooner while the rig returns at exactly the same time."
4. **"I" takes a position.** Bad: L379 "In accounts payable, I would examine…" Good: L461.
5. **People are the subjects.** Bad: L201. Good: L72 "Someone still has to check the part, compare the offer, get approval and place the order."
6. **One number beats a list; no three matched sentences in a row.** Bad: L88. Good: L255 "Checking $94,000 against a $50,000 limit is arithmetic."
7. **One question per paragraph.** Bad: L215, five in a row. Good: L326 "Why weekly?"
8. **Let one sentence per paragraph run to 25 words.** Bad: L90 "The business sets the rule. Someone must keep… The system must check…" Good: L461, a 12-word position, then 25 words of arithmetic.
9. **Use the reader's words.** Bad: L517 "runner integration remain pending". Good: L557 "No live Atlas model experiment has been conducted."
10. **One modal where the doubt is real.** Bad: L473 "may be quite specific". Good: L446 "That amount is not an AI benefit."

## 8. Subtitle

The current subtitle is his own title brief (transcript item 9) with "together", "figuring out" and "actually" removed.

1. *Figuring out together where AI actually helps a business*
2. *If the AI gets better, what gets better for the business?* (from L21)
3. *Where AI helps a business, and where ordinary software is enough* (from L33)

## 9. What I could not judge

- I had about 430 words of his own writing, all chat instructions. The approved voice reference named in `EDITORIAL_GUIDE.md` is not in the repository. I cannot say whether he contracts in published prose, how long his sentences run or how he states a caveat. 1,500 words he wrote unaided for readers, or ten minutes of him explaining the $94,000 purchase aloud, would settle it.
- Which first-person sentences he holds.
- Reader response, evidence accuracy, rendered layout.
