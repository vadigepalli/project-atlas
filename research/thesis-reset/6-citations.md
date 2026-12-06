# 6. Citations and references: audit and a rule

**AI desk review.** Written by an AI researcher from `publication/playbook.md`, `publication/claims.md`, `publication/EDITORIAL_GUIDE.md`, `tests/browser/atlas.spec.ts`, `scripts/render-publication.ts` and `src/main.ts` as they stood on December 6, 2026. No link was opened and no source was re-checked. Nothing in the manuscript was edited. Line numbers refer to `publication/playbook.md`.

## Recommendation

Adopt this rule:

> **In the chapters, name a source only where the chapter's argument rests on its finding (at most one per chapter) or where the page uses someone else's framework; every other source becomes a plain sentence with a numbered note at the back, and everything about a source's method and limits lives in its note.**

Three conditions keep it honest:

1. The plain sentence may claim no more than the source supports once its limits are applied. Scope words stay in the sentence ("one company", "said", "estimated").
2. Every borrowed idea keeps its originator's name, either in the text or in the note at the point of use.
3. Every figure that stays in the text carries a note marker. If a source moves to the back matter without a marker, its sentence moves with it.

What the rule does to the main text (everything before "Research notes and provenance"):

| Measure | Now | After |
| --- | ---: | ---: |
| Sources named in running text | 34 sources, cited 43 times | 5, each named once |
| External links in running text | 39 | 0 (all in notes) |
| Sentences whose main job is to qualify a source | 31 | 0 (scope kept as a clause; limits in the note) |
| Note markers | 0 | 26 |
| Sources moved to a "lineage and related work" paragraph in the back matter, no marker | 0 | 10 |

The five that stay named: *The Enterprise Brain* and its coauthors (opening, line 15); the consultant experiment by Dell'Acqua and colleagues (§1.4, line 133); Josh's discovery article (§3.4, line 287, under the four-way table); Humlum and Vestergaard (§5.3, line 456); METR (§6.3, line 554). The Executive perspective and Chapters 2, 4 and 7 name no external source.

No renderer change is needed if the markers are plain `<sup>n</sup>` and the notes sit inside the existing "Research notes and provenance" section (section 6 below).

## 1. Counts

"Named citations" counts each source once per paragraph that cites it, whether it is named in the sentence or only in the link label. METR's two reports are counted separately.

| Section (lines) | Words | External links | Named citations | Internal links | Cross-references to own sections | Source-qualifying sentences |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Opening (1–18) | 292 | 1 | 1 | 0 | 0 | 1 |
| Executive perspective (19–90) | 1,426 | 1 | 1 | 1 | 11 | 2 |
| 1. Rethinking transformation (91–144) | 1,315 | 11 | 12 | 0 | 1 | 6 |
| 2. Understanding the enterprise (145–235) | 1,856 | 3 | 3 | 0 | 0 | 3 |
| 3. Organizational conditions (236–316) | 1,822 | 5 | 5 | 0 | 0 | 3 |
| 4. Discovering and redesigning work (317–427) | 2,355 | 1 | 1 | 0 | 2 | 2 |
| 5. Underwriting the economics (428–511) | 2,187 | 6 | 7 | 0 | 1 | 7 |
| 6. Experimenting with Atlas (512–600) | 1,773 | 10 | 12 | 1 | 0 | 4 |
| 7. Field guide (601–700) | 2,244 | 1 | 1 | 1 | 2 | 3 |
| **Main text** | **15,270** | **39** | **43** | **3** | **17** | **31** |
| Research notes and provenance (701–739) | 995 | 2 | 11 | 4 | 0 | 11 |

Also in the main text: 5 locators into other people's works that look like cross-references (book "Chapter 14" at line 139 and "Chapter 11" at 272; Josh's "§6" at 287, "§§3–6 and 10–13" at 323, "§§10–13" at 504).

The 39 links go to 36 different addresses and 34 different sources. Three patterns explain most of what the author saw:

- **Concentration.** Chapters 1 and 6 hold 21 of the 39 links. Lines 101–135 are 6% of the main text and hold 28% of its links.
- **Citation tails.** 26 of the 29 paragraphs with external links end in a bare link fragment after the last sentence (35 links). On the printed page that is an underlined label with no address.
- **Generic labels.** 13 link labels say only "Published study", "Original article", "Original memo", "post", "reply" and similar, so a reader of the PDF cannot tell what is cited.

Densest passages:

| Lines | Where | What is there |
| --- | --- | --- |
| 117–125 | §1.2–1.3 | 7 links and 7 sources in four consecutive paragraphs (268 words) |
| 101–135 | §1.1–1.4 | 11 links, 11 sources, 6 qualifying sentences in 926 words |
| 101 | §1.1 | 1 study, 3 authors, 2 figures, 2 qualifying sentences |
| 264–272 | §3.3 | Bain, two Mollick links and a book chapter in five paragraphs |
| 454–466 | §5.3–5.4 | McKinsey, Humlum and Vestergaard, Willison; 5 qualifying sentences |
| 522, 548, 554, 572, 597 | Chapter 6 | 10 links, 8 of them benchmarks, methods papers and preprints |
| 666 | §7.3 | 1 survey, 3 of 6 sentences qualify it |

Two housekeeping points surfaced. The METR study is linked to two different addresses (arXiv at line 135, METR's site at 554; ledger C09 uses the latter). The McKinsey link at line 454 is a PDF, while ledger C40 links the landing page. One note per source settles both.

## 2. Classification of every external source in the main text

Classes: (a) load-bearing, (b) colour, (c) defensive, (d) credit. "Under the rule": **named** stays in the text with a note; **note** becomes a plain sentence with a marker; **back** moves with its sentence to the back matter.

| # | Source | Lines | Class | Why | Under the rule |
| ---: | --- | --- | :---: | --- | --- |
| 1 | *The Enterprise Brain* (Thomas, Nair and the author) | 15, 17, 139, 272, 518, 578 | d | The paper works through the book's argument; joint credit is required | named at 15; notes at 139, 272, 578 |
| 2 | BCG, Applied AI Index 2026 | 41 | c | Answers an unstated "AI projects fail" objection; three sentences then qualify it | note |
| 3 | Brynjolfsson, Li and Raymond, *Generative AI at Work* | 101 | a | The one measured gain in a real operation; supports "count resolved outcomes and ask who benefits" | note (Chapter 1's named slot goes to #11) |
| 4 | Thoughtworks | 117 | d | Prior use of "organizational harness" | note |
| 5 | Salesforce | 117 | c | Shows awareness of vendor framing | same note as #4 |
| 6 | Celonis | 117 | c | As #5 | same note as #4 |
| 7 | Galbraith | 121 | c | Intellectual lineage; nothing on the page depends on it | back |
| 8 | Aghion and Tirole | 121 | d | Formal authority versus real control is used in §3.3 | note |
| 9 | Virtual Design Team paper | 123 | c | Disclaims novelty | back |
| 10 | Feldman and Pentland | 125 | d | "The official process and the real transaction may differ for a reason" is their idea | note |
| 11 | Dell'Acqua and colleagues, consultant experiment | 133 | a | "Help on some tasks, harm on others" underpins treating routine and hard cases separately | **named** |
| 12 | METR developer study (2025) | 135, 554 | a | People believed AI helped when measured time was longer; underpins agreeing the test first | **named** at 554; delete the forward reference at 135 |
| 13 | METR 2026 update | 135, 554 | a | Without it #12 would overstate | in #12's note |
| 14 | P&G workshop, *The Cybernetic Teammate* | 198 | b | Illustrates "question which handoffs are necessary" | note |
| 15 | Lütke, Shopify memo | 212 | b | Example of making AI use an expectation | note |
| 16 | Mollick, 2023 essay | 216 | d | The idea that people hide useful AI use | note |
| 17 | Bain, June 2026 report | 264, 468 | b | The point about where the person enters stands without the percentages | note; delete the back-reference at 468 |
| 18 | Mollick, November 2026 post and reply | 270 | d | Inspires the reviewer challenge (ledger C39) | note |
| 19 | Josh, discovery article | 287, 323, 504 | d | Four-way work types, transaction reconstruction, portfolio question | **named** at 287; notes at 323, 504 |
| 20 | NIST AI RMF | 313 | c | "We do not replace the framework" | note |
| 21 | Drilling-company filing (Transocean) | 436 | a | Shows that real contracts pay different rates in different states, which the worked example relies on | note |
| 22 | *The Productivity J-Curve* | 446 | c | One sentence and a link | note, or cut the sentence |
| 23 | McKinsey, State of AI 2026 | 454 | a | Same claim as #24, self-reported | note |
| 24 | Humlum and Vestergaard | 456 | a | Reported benefits against recorded earnings and hours: the evidence for "capacity is not cash" | **named** |
| 25 | Willison | 466 | b | Illustrates "the work continues after generation" | note |
| 26–28 | WorkArena++, TheAgentCompany, τ-bench | 522 | c | Research positioning | back |
| 29 | Preregistration paper (Nosek et al. in the ledger) | 548 | c | Methods pointer | back |
| 30 | Statistical-testing guidance (Dror et al. in the ledger) | 572 | c | Methods pointer | back |
| 31–33 | CoworkerBench, ORGWorld, Harness-Bench | 597 | c | "Research leads, not validation" | back |
| 34 | BCG, AI at Work 2026 | 666 | b | §5.3 already argues the point | note |

Totals: 7 load-bearing, 5 colour, 15 defensive, 7 credit. Nearly half the sources are there to show the homework, and they sit mostly in Chapters 1 and 6.

## 3. The three rules

| | Stricter | **Recommended** | Looser |
| --- | --- | --- | --- |
| Rule | No external source is named and no marker appears in the chapters; a "Sources by section" list at the back is keyed by section and opening phrase. Only the book (opening) and a credit line under a borrowed table are named. | As stated above. | Name every load-bearing, colour and credit source, once, with one sentence of description and one clause of limits; move the 15 defensive sources to the back matter. |
| Named in main text | 2 | 5 | 19 |
| Links in main text | 0 | 0 | about 24 |
| Markers | 0 | 26 | 0 |
| Honesty | Holds on paper, but a figure such as "19 percentage points" has no visible answer to "says who?", so figures would have to leave the text too. | Holds: every figure has a marker and every credit a name. | Holds, and is closest to the current draft. |
| Reads as | A trade book | A practical guide with notes | Still a research review in Chapters 1, 3 and 5 |

I recommend the middle rule. The looser one leaves a named source in about twenty paragraphs, which is the author's complaint. The stricter one forces a choice between dropping the figures and showing them unsupported.

One reconciliation is needed. `EDITORIAL_GUIDE.md` line 11 says to keep evidence qualifications beside consequential claims. The rule meets that for external sources by scoping the claim inside the sentence. It does not touch the labels on Atlas's own figures (section 5).

## 4. The rule applied to the three densest paragraphs

Lines 117 and 101 score highest on links plus names plus qualifying sentences. Line 597 ties with them but is a single sentence that simply moves to the back matter, so the third example is line 666, which has the most qualifying sentences. Note wording is taken from the current text.

| Line | Before | After |
| --- | --- | --- |
| 101 | Research can help us choose a useful measure. In the published *Generative AI at Work* study, Brynjolfsson, Li and Raymond studied data from 5,172 customer-support agents at one company during a staggered rollout. They estimated an average increase of about 15% in issues resolved per hour, with larger benefits for less-experienced and lower-skilled workers. This was an observational rollout analysis, not random assignment, so its causal interpretation depends on the research assumptions. It measured operating output; it did not establish equivalent savings or autonomous resolution. [Published study](…). | Research can help us choose a useful measure. When one company rolled out an AI assistant to its customer-support agents, a study estimated about 15% more issues resolved per hour on average, with larger gains for less-experienced and lower-skilled agents.<sup>3</sup> |
| | | *Note 3.* Brynjolfsson, Li and Raymond, *Generative AI at Work*, published version [link]. Data from 5,172 agents at one company during a staggered rollout. An observational analysis, not random assignment, so the causal reading depends on the research assumptions. It measured operating output, not savings or autonomous resolution. |
| 117 (folded into 115) | This framing has precedents. Thoughtworks used "organizational harness" before this project; Salesforce and Celonis describe related enterprise context and control architectures. We should credit that work and be precise about what it gives us: published propositions and product designs whose effectiveness still needs evidence. [Thoughtworks](…), [Salesforce](…), [Celonis](…). | You will sometimes see the surrounding mechanisms described as a "harness"; the phrase "organizational harness" was in use before this project.<sup>4</sup> I find the term useful up to a point. *(the rest of line 115 unchanged; line 117 deleted)* |
| | | *Note 4.* Thoughtworks used "organizational harness" before this project; Salesforce and Celonis describe related enterprise context and control architectures. These are published propositions and product designs whose effectiveness still needs evidence. [three links] |
| 666 | Include a decision about released capacity in that plan. BCG's 2026 AI at Work survey found that 66% of regular frontline AI users reported limited or no guidance on using time saved. Here, frontline means individual white-collar employees, not offshore crews. The full survey covered 11,749 workers in 14 markets; the relevant subgroup count was not available in the accessed report. This is reported experience, not measured time or cash. It gives the sponsor a practical question to resolve before expansion: what work should the team do with any capacity we actually release? [BCG study](…). | Include a decision about released capacity in that plan. In one large employee survey, about two-thirds of regular AI users in individual white-collar roles said they had little or no guidance on what to do with the time saved.<sup>26</sup> Settle that before expansion: what work should the team do with any capacity we actually release? |
| | | *Note 26.* BCG, AI at Work 2026 [link]: 66% of regular frontline AI users reported limited or no guidance on using time saved. "Frontline" means individual white-collar employees, not offshore crews. The full survey covered 11,749 workers in 14 markets; the subgroup count was not available in the accessed report. Reported experience, not measured time or cash. |

The three paragraphs fall from 229 words to about 105 in the main text, and nothing is lost from the document.

Markers by section after the rule: opening 1, Executive perspective 1, Chapter 1 six, Chapter 2 three, Chapter 3 five, Chapter 4 one, Chapter 5 six, Chapter 6 two, Chapter 7 one.

Two things the notes need that the text does not have today. "Josh" is a first name only; `research/sources/josh-discovery.md` records the title and handle, and the note should carry them. Thirteen sources appear only under a generic link label; take their author, title and year from `claims.md` and `research/evidence/`, not from memory.

## 5. Internal clutter

| Item | Count and place | Does an operating leader need it? | Proposal |
| --- | --- | --- | --- |
| Reading-route cross-references | 6 (lines 74, 76) | Yes | Keep, in one paragraph, in one notation ("Chapter 4", not "§4.4" in one line and "Section 4.4" in another) |
| Other cross-references | 11 (lines 27, 29, 45 twice, 68, 135, 402, 422, 468, 651, 691) | Three of them | Keep the Exhibit 1 caption (29), "Chapter 6 sets out what would prove me wrong" (45) and "Chapter 7 has a blank copy" (68). For the other 8, name the thing ("the two-supplier example") or drop the pointer |
| Locators into other works | 5 (139, 272, 287, 323, 504) | No | Notes. "§6" at line 287 reads as this paper's Chapter 6 |
| Links to repository files | 3 (47, 520, 613) | One | Keep the one-page decision note (613). Move the other two to the back matter; in the PDF they print as "(companion source)" and cannot be opened |
| Unlinked pointers to project documents | "The design calls for / specifies / uses" and "The protocol specifies" (544, 548, 572, 574); "study design" (295, 590); "the approved profile" (149, 153, 185, 436, 475); "v0.2" (590) | No | Say what the thing is ("our test plan", "Atlas's company facts") or move the sentence to provenance |
| "How to read the evidence" block | 1 (line 13) | Yes, once | Keep, shortened |
| "Basis" columns in Exhibits 1 and 2 | 2 columns, 9 cells (31–37, 51–56) | Yes | Keep. A one-word label beside the number that matters is the cheapest honest form |
| "Evidence boundary" column | 6 cells (82–89) | No | Back matter |
| §6.6 evidence table | 6 rows (586–593) | Yes, once | Keep as the single statement of what has and has not been tested |
| Sentences saying Atlas is fictional, unmeasured or not implemented | about 65 by hand (83 by keyword match including table rows); about 18 in Chapter 6 | A handful | Say it at the front, on each exhibit and worked calculation, and in §6.6. Project rules require a label beside every consequential figure, so consolidate duplicates; do not remove the last label near a number |
| Release and project mechanics | Line 9 (edition and target date); 544–552 and 591–593 (adjudication, runner integration, preflight, provider and budget); "owner-approved" (574) | No | Provenance. `EDITORIAL_GUIDE.md` line 39 already says so |
| Highlight | `<mark data-op="O1">` (45) | No | Prints as a yellow highlight until the owner keeps or strikes the paragraph |
| Case identifiers | `tradeoff-01`, `tradeoff-02`, `PART-PUMP-17`: 10 uses (31, 361, 374, 380, 496, 631) | Once | Name the cases in words. Keep the identifiers at line 361, where the reader is sent to Atlas Lab |

The per-source qualifiers in the chapters also repeat what lines 731–735 already say in general terms (selective review, consultancies' commercial interest, self-report, posts as argument). The back matter is already built to carry them.

## 6. What depends on the wording, and the renderer

**Pinned by `tests/browser/atlas.spec.ts` (lines 192–220).** None of these is touched by the rule, but an edit could break them:

- "No live Atlas model experiment has been conducted." must stay verbatim (line 584).
- `tradeoff-01` must appear at least once, and the manuscript must stay above 8,000 words.
- A link whose text is exactly "one-page decision note" must exist in Chapter 7 (line 613), and one whose text is exactly "The claim ledger" in the research notes (line 737). Each must stay unique in its section: a second link with the same text, for example in a new note, fails the test.
- The section titles "5. Underwriting the economics", "7. The transformation field guide" and "Research notes and provenance", the heading text "Decide what we are comparing" and the title "The Enterprise, Reworked".

**Pinned by `scripts/render-publication.ts`.** The exact headings "A worked enterprise approach with Atlas Lab", "What I want you to take away" (followed by its numbered list), "4.8 What I would do in the first working session" and "7.6 Close the guide and try this on another workflow", and the bold lead "Check your reasoning afterward." `src/main.ts` also matches seven internal link targets by exact string, so a moved internal link must keep its target unchanged.

**Pinned by the rule itself.** Line 733 ("The links beside the claims identify the sources actually used") becomes false and should say the notes do this. Line 468 ("As the Bain discussion in Chapter 3 suggests") and line 135 (the forward reference to METR) depend on where those sources are named. The location column in `claims.md` stays valid because every marker stays in its current section.

**End-notes and the renderer.** I tested `marked` 18.4.0 as the project uses it:

- `<sup>3</sup>` passes through, and a numbered list in the back matter renders as notes. No renderer change is needed for this form.
- Markdown footnote syntax (`[^1]`) is not supported and prints literally.
- Linked markers (`<a href="#n3">`) would need changes in two places. Line 21 of the renderer rewrites every non-http link, so each marker would print as "3 (companion source)". In the app, a `#n3` address trips the hash router and sends the reader to the Enterprise view; the note would not be on screen anyway, because the app shows one `## ` section at a time. Use unlinked markers.
- The PDF style sheet has `ol{break-inside:avoid}`. A 26-item note list would probably be pushed to a fresh page before it breaks (I did not render one). This is cosmetic; writing each note as its own paragraph, or a one-line style exemption, avoids it.
- A new `## Notes` heading would add an item to the app's chapter list, force a page break and stay off the PDF contents page unless `publication/chapters.json` gains an entry. A bold "Notes" lead inside "Research notes and provenance" needs none of that.

## Method and limits

Counts of links, cross-references and identifiers come from a script (`/tmp/claude-0/-home-user-project-atlas/c794bdb2-05b4-51b2-8062-77ca1e74ec4c/scratchpad/count.py`); named citations, qualifying sentences and classes were then checked by hand against the text. Whether a sentence's "main job" is to qualify a source is a judgment: 31 is my hand count, and another reader could reasonably land between 28 and 35. The classification is one reviewer's reading of what each paragraph needs, not a test with readers. The "after" texts are illustrations for the author to rewrite in his own voice. I did not read `private/` or the other researchers' reports.
