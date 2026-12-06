# Review 5 of 5: building a public profile

6 December 2026. AI desk review. Read in full: both publication files and both earlier positioning reviews. Skimmed: README, STATUS, the walkthrough, the generated comparison output and the app source. The app was not run. No web search used the author's name, the title, the earlier book or the project name.

## 1. The benchmark: six practices

| Practice | Evidence |
| --- | --- |
| **A stated remit and an own-words rule.** "A research-based view on the implications of AI"; "I do write every post myself, only asking for AI feedback after I have finished a complete draft." | [1] |
| **Volume while attention was forming, slower since.** The sitemap lists 16 posts in 2022 (the earliest on meetings and creativity, before the AI turn), 57 in 2023, 17 so far in 2026. The home page shows "Over 518,000 subscribers". | [2][3][4][5] |
| **Public experiments with a visible constraint and the shortfalls left in.** "What can AI do in 30 minutes?" (25 March 2023) shows prompts and outputs and admits "I didn't get around to the icon in the time limit." Fortune covered it next day. | [6][7] |
| **Own research as the spine, translated at once with caveats.** His essay on the 758-consultant field experiment (16 September 2023) calls the paper "not yet peer-reviewed". Journal publication came in March 2026. | [8][9] |
| **Recurring formats.** The "opinionated guide to which AI to use", reissued since 2023, fills much of his most-popular list; the other staple is a hands-on piece at each model release ("I had early access…"). | [10][11] |
| **Portable names and free assets.** "Jagged frontier", "centaurs and cyborgs", "Leadership, Lab, and Crowd"; a prompt library under CC BY 4.0; a book consolidating the essays. | [8][12][13][14] |

**Not copyable:** the Wharton post and lab [14]; co-authors and a firm that put 7% of its consultants into an experiment [8]; early model access [11]; a newsletter already running when ChatGPT arrived; four years of accumulation. **Copyable:** own words, a fixed question, admitted failure, a repeated format, plain names, a free asset.

Three practitioners:

- **Simon Willison**, independent developer. Named "prompt injection" in a post with a runnable example [15]; runs one odd test (a pelican on a bicycle) against every new model [16]; adds "write about it" to the definition of done [17]; publishes funding disclosures [18]. His own tools are his evidence.
- **Hamel Husain.** One narrow subject, evaluation, taught through one real client case with screenshots [19], then a course [20]. He uses client artefacts; this author cannot.
- **Eugene Yan.** Wrote publicly while a principal applied scientist at Amazon (2020–2025) and co-wrote an O'Reilly practitioner report with five peers [21][22]. The closest model for the employer constraint. Cadence unverified.

## 2. Gap statement

**Has, and the benchmark does not:** an operator's attention to authority, approval and cost per legitimate outcome; a company anyone can run and reproduce; a result against his own interest (rules resolve 20 of 20, line 35) in the opening.

**Lacks:** any observed result (no live run, reader or domain expert); a body of work in his own words (line 680 discloses AI drafting); a cadence; a hosted product; a channel.

**Not closable by one paper:** volume, institutional authority, research access. The benchmark's 30 November 2026 essay is itself about organisational AI [23], so general commentary there is occupied. The open ground is narrow: one decision, worked to the number, in a company the reader can run.

## 3. The repeatable engine

| Format | One instalment | Hours |
| --- | --- | --- |
| **A. One question, one run** | An operator's question; the reader's prediction; one matched run across the three arrangements, at most four numbers; the one condition that reverses it; what it cannot show; scenario id and digest. 400–500 words. | 2–3 from existing output; 5–6 with a new condition |
| **B. A study, read against one decision** | What one published study measured and what it would change in the Atlas purchase. 600 words. A dozen exist in embryo (lines 78, 110, 175, 241, 427, 429, 527). | 3–4 |
| **C. Live run report** | A question fixed in advance, the result including a null, cost, every failure. | 8–12 plus an unapproved model budget |

**Pick: A fortnightly as the spine, C once inside 90 days, B only when a study truly bears on a decision.** Eight instalments of A already sit in the generated outputs: the bottleneck (84/72/69 hours becomes 318/318/318); heavy checking (assisted 102 against existing 84); the quiet period (redesign 31 hours and $140,000 against 28 and $94,000); the qualification gap; the cheapest route (246 hours against 84); rules 20 of 20; always-escalate 7 of 20; the AI-versus-rules worksheet.

The limit: format A computes the consequences of the author's own assumptions. After about eight it repeats. Format C, or conditions supplied by readers, keeps it honest.

## 4. Manuscript changes

**Shareable units**

| Unit | Location | Action |
| --- | --- | --- |
| Two quotes and a limit | line 23, §4.4 | **Create** a four-cell result exhibit: restoration hour 74 / 20 when the part is the constraint, 106 / 106 when another repair is. §4.4 has inputs but no result table. |
| Rules resolve 20 of 20 | lines 35, 513 | **Create** one row: rules 20/20, cheapest-eligible 20/20, always-escalate 7/20, AI not run. |
| "Capacity is not cash"; the −$4,200 worksheet | §5.3, §5.4 | Travels as is. |
| 84/72/69 against 318/318/318 | walkthrough and `output/` only | **Absent from both publication files.** Add to `operating-lab.md`, Decision 1. |
| Three lines | 82 ("the order can arrive sooner while the rig returns at exactly the same time"); 243 (authority by typing an approver's name); 437 ("Showing zero would turn failure into apparent efficiency") | Set as pull quotes. |

**Recurring device.** Two habits, not a framework:

1. *Three tags on every number*: ASSUMED (an input someone chose), COMPUTED (what the rules produce), OBSERVED (a live run or cited study). The manuscript does this in prose 58 times (fictional, synthetic, invented, modeled, conditional, illustrative). A tag is shorter, survives a screenshot, and shows that Atlas's OBSERVED column is empty.
2. *"Now make it fail"*: each claim is followed by the condition that reverses it. The text already does this four times (tradeoff-02; 11 minutes for 8; the quiet period; the bank-detail change). Name it.

**Opening.** 261 words of status, caveat and prior-book lineage (lines 9–17) now precede the hook. Proposed replacement for lines 9–27:

> A rig is down and needs a pump part. Two suppliers qualify. One delivers for $39,000 in about three days. The other delivers for $94,000 in under one. The buyer can sign for up to $50,000.
>
> Which do you buy? Before reading on, write down your answer, the one fact you most want to know, and who has to approve it.
>
> Here is what decides it. If the part is what keeps the rig down, the faster route brings service back 54 hours sooner, and at this contract's assumed rates that is worth about eight times the extra $55,000. If another repair will keep the rig down for more than four days anyway, the same $55,000 buys nothing. Same part, same prices, opposite answer. In both cases the buyer cannot approve $94,000 alone.
>
> Nothing so far needed AI. That is why I start here: before asking where a model helps, I want to know what the decision depends on, who may make it, and what ordinary rules already get right.
>
> The company, Atlas, is fictional. Every number in it is assumed or computed from assumptions, and you can run it yourself. No live AI experiment has been run in it yet.

Move line 13 into a sidebar after this, and lines 15–17 to the author note.

**Title page.** Drop "coauthor of…" from the byline (line 5) and the heading at line 7. A byline leaning on a three-author book reads as its sequel, which the project rules say this is not.

> **The Enterprise, Reworked**
> *[subtitle]*
> [Author name]
> Working edition, 6 December 2026. With Atlas Lab, a fictional company you can run.
> Atlas is invented. Its figures are assumed or computed. No live AI run yet.

**Author note** (lines 674–680), first person, subject to the owner's final review:

> I lead enterprise AI work inside a large company and co-wrote an earlier book on how organisations must change for AI. This paper and Atlas Lab are a separate, personal project. Nothing in them comes from an employer or a client; I built a fictional company so the reasoning could be public. AI agents helped me research, draft, check and build it. The judgments are mine, and so are the errors. If something is wrong, tell me at [channel]. Corrections are logged at [link].

Naming employers (line 676) is for the owner and those employers to decide.

## 5. Product changes

**Today nobody can visit.** The lab needs Node 22 and `npm ci`; hosting is an owner decision. The default route opens on a prediction box. The comparison is the second tab and shows one condition at a time. The URL holds only the area (`src/main.ts:38`), so no link reaches a specific run. `index.html` has no preview metadata.

**Sixty-second target:** one landing card, "Same company. Same purchase. Flip one condition." Three arrangements, unavailable hours, one switch between "the part is the constraint" and "another repair is". The words *fictional, computed, no AI was run* sit inside the frame, because screenshots lose captions. One permalink per run.

**Reasons to return:** a dated run log; a "break this" issue template, with accepted challenges credited and turned into instalments; a corrections log; the first live result.

## 6. Ninety days at 8–10 hours a week

| Weeks | Work | Hours |
| --- | --- | --- |
| 1–2 (to 18 Dec) | Opening, title page, author note, three exhibits; licence; private-history remediation; written employer clearance; choose a channel. No posting. | 18 |
| 3 | Release decision; instalment 1 (the bottleneck reversal), written by the author. | 9 |
| 4–11 | Instalments 2–5 on alternate weeks (3 h); replies and corrections (2 h a week); primary reading (2 h); freezing the live comparison if a provider and budget are approved (2–3 h). | 8–9 a week |
| 12 | Live run report, whatever it shows; otherwise the frozen protocol, labelled as such. | 10 |
| 13 | Review the measures; continue, change or stop. | 4 |

An email sign-up touches the no-lead-generation rule; record it as a decision first.

**Measure:** independent reproductions reported; corrections from named practitioners accepted; decision notes readers complete on their own work; people who respond to two or more instalments; a practitioner using the reversal in their own argument. Set thresholds before instalment 1; I have no base rate to offer. Followers, impressions and stars do not count.

## 7. Risks

- **Imitation.** Copying the benchmark's formats (model reviews, tool guides) fails without early access and invites a comparison the author loses.
- **Overclaiming.** The 84/72/69 pattern exists because assistance effects were typed in. Posting it as "assistance cuts downtime" would be a fabricated finding. No lab number goes out untagged, and none as a percentage improvement.
- **Employer.** A named senior employee publishing regularly on enterprise AI will be read as describing the employer. Offshore drilling helps; written clearance before the first post helps more. I have seen no policy.
- **Volume without substance.** The benchmark writes every post himself [1]. AI-drafted instalments would build an account, not a voice. Four hundred words a fortnight in his own hand is the minimum.
- **Exposure.** The public repository still tracks private history. Fix that before sending readers there.

## 8. Subtitles

1. **Where AI helps, where rules are enough, and who still decides.** My pick for the title page; it includes the possibility that rules win.
2. **One purchase, followed through a company you can run.** My pick for a social post and the lab's tagline.
3. **Following one decision through a business before adding AI.**

The current proposal presumes AI adds value, which the paper declines to presume.

## 9. Not verified or not judged

- The benchmark's X posting frequency and follower counts; the terms of his early access; the Bloomberg profile (blocked); bestseller status beyond his faculty page and Wikipedia.
- Which practices caused his standing. The table shows only what is visible.
- One faculty page contained text addressed to AI systems; it was ignored.
- Husain's course figures are self-reported. The manuscript's X links were not checked.
- The app's screens; employer policy; co-author and publisher expectations; whether the author will write unaided at this cadence; whether anyone wants this.

## Sources

1. https://www.oneusefulthing.org/about
2. https://www.oneusefulthing.org/sitemap/2022
3. https://www.oneusefulthing.org/sitemap/2023
4. https://www.oneusefulthing.org/sitemap/2026
5. https://www.oneusefulthing.org/
6. https://www.oneusefulthing.org/p/superhuman-what-can-ai-do-in-30-minutes
7. https://fortune.com/2023/03/26/wharton-professor-ai-tools-openai-chatgpt-30-minutes-business-project-superhuman-results/
8. https://www.oneusefulthing.org/p/centaurs-and-cyborgs-on-the-jagged
9. https://aiinstitute.hbs.edu/back-to-the-beginnings-of-ai-at-work/ (working paper: https://papers.ssrn.com/abstract=4573321)
10. https://www.oneusefulthing.org/archive?sort=top
11. https://www.oneusefulthing.org/p/what-it-feels-like-to-work-with-mythos
12. https://www.oneusefulthing.org/p/making-ai-work-leadership-lab-and
13. https://gail.wharton.upenn.edu/prompt-library/
14. https://mgmt.wharton.upenn.edu/profile/emollick/ and https://en.wikipedia.org/wiki/Ethan_Mollick
15. https://simonwillison.net/2022/Sep/12/prompt-injection/
16. https://simonwillison.net/tags/pelican-riding-a-bicycle/
17. https://simonwillison.net/2022/Nov/6/what-to-blog-about/
18. https://simonwillison.net/about/
19. https://hamel.dev/blog/posts/evals/
20. https://hamel.dev/
21. https://eugeneyan.com/about/
22. https://www.oreilly.com/radar/what-we-learned-from-a-year-of-building-with-llms-part-i/
23. https://www.oneusefulthing.org/p/the-organizational-ai-gap
