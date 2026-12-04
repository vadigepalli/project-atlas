# What happened to the AI class of 2023–24?

*Working brief for discussion. Draft, not for circulation. 3 December 2026.*

## The idea in one paragraph

Everyone now says the same thing about enterprise AI: models improve faster than organisations can absorb them, so what you build around today's model loses value, while data, integration and governance gain it. Bain's 2026 Technology Report says it. So do Accenture, Forrester and a long line of blogs. None of them test it. I want to write a long-form, solo-authored report that does: take the AI initiatives companies announced in 2023–24, find out what became of each by late 2026, and see which parts were kept and which were replaced. I could not find a published study that does this.

## What I built to test it

- **73 initiatives, 65 of them first announced in 2023–24**, across three groups: 20 from large incumbents (banks, retailers, restaurants, pharma, industrials), 19 from digital and AI-native companies, 26 from the frontier labs and their platform arms.
- Each initiative is broken into its parts (model, scaffolding, data access, system integration, evals, governance and so on), and each part is coded as kept, extended, replaced, removed or unknown, with a source. That gives **294 coded parts**.
- About 300 source pages were read in full and quotes checked against the page text. Some pages were paywalled or blocked, and the incumbent group is the least complete.

## What the data says so far

**1. The closer a company is to the frontier, the more it replaces.**

| Group | Parts with a known fate | Replaced or removed |
|---|---|---|
| Incumbents | 44 | 14% |
| Digital and AI-native | 70 | 36% |
| Frontier labs | 101 | 42% |

**2. Incumbents almost never rebuild, at least in public.** Of 20 incumbent initiatives, 13 simply expanded and one was truly rebuilt (Thomson Reuters' CoCounsel). Nearly half of their parts are "unknown" because incumbents announce programmes, not internals.

**3. The model is the part that turns over. Data access and integration are the parts that last.**

| Layer | Known fates | Replaced or removed |
|---|---|---|
| Data and context access | 18 | 11% |
| Tool and system integration | 43 | 23% |
| Governance and controls | 11 | 27% |
| Scaffolding and orchestration | 51 | 29% |
| Evals and testing | 9 | 33% |
| Vendor product or packaging | 42 | 43% |
| Custom or fine-tuned models | 18 | 50% |

**4. "The model got better" is rarely why things get replaced.** I sorted the 73 replaced or removed parts by the reason the company gave:

| Stated reason | Parts |
|---|---|
| Vendor or company consolidated, renamed or re-platformed its product | 33 |
| Business or organisational decision | 13 |
| A newer model was swapped in for an older one | 12 |
| The first design did not hold up in use | 7 |
| No reason given | 7 |
| Off-the-shelf product displaced a custom build | 1 |

Among the 2023–24 initiatives I found no documented case where scaffolding was retired because a better model made it unnecessary. When scaffolding was replaced, it was because the first design failed at scale (Shopify, Salesforce, Replit, Khan Academy) or because the platform underneath moved. The one first-hand account of deleting scaffolding as models improved comes from a single lab's 2025–26 coding tool, which falls outside the 2023–24 window.

**5. The platforms enterprises build on have short lives.** Eight lab features launched in 2023–24 have been retired or given an end date, with a median life of 15 months. Examples: ChatGPT plugins (13 months), the Assistants API (33), custom GPTs (37). This counts only what was retired, so it is not yet a true survival rate.

## Where this leaves the thesis

The consensus story is half right. Depreciation is real, but it is not where people say it is. It sits in the model slot and in vendor platforms, not mainly in a company's own scaffolding. And incumbents show almost none of it.

That last point has two readings, and the data cannot yet separate them:

- **Vendors carry the depreciation.** Incumbents buy products, so the rebuilding happens upstream and they inherit the result.
- **Incumbents have not rebuilt yet.** They are extending first-generation designs that the digital natives have already torn up, in some cases several times. Notion describes its current agent harness as the sixth generation.

The second reading is the uncomfortable one, and probably the more useful to write about.

## What I am unsure of

- **Disclosure bias.** Labs publish deprecation notices and incumbents do not, so some of the gap in finding 1 is reporting, not behaviour.
- **Sample.** The cases were chosen by hand, and there are too few evals and governance parts to say much about either.
- **Coding.** One person's judgement, applied once. Some labels need tightening, and the cause coding in finding 4 is mine.
- **Counter-arguments I have to answer.** Model access may still matter (Bain notes that small accuracy gaps compound over multi-step work). Slow absorption can be rational (Narayanan and Kapoor). The "durable" investments may themselves be overtaken (Mollick).

## Where I would like your reaction

1. From where you sit, is "incumbents extend, they don't rebuild" real, or an artefact of what companies choose to disclose?
2. Which reading of the incumbent gap do you believe?
3. Does "your vendor's platform has a 15-month life" land with peers as a planning problem, or is it already priced in?
4. I intend this as a solo piece that cites our book once as earlier work and uses none of its frameworks. Do you see any issue with that, from the co-author side or the employer side?

## Sources behind the framing

- Bain, "The AI-Native Enterprise: Absorption Is the New Advantage", Technology Report 2026: https://www.bain.com/insights/the-ai-native-enterprise-absorption-is-the-new-advantage-technology-report-2026/
- Tian Pan, "The Two-Speed Roadmap": https://tianpan.co/blog/2026-06-18-the-two-speed-roadmap-planning-around-the-model-floor
- Ethan Mollick, "The Bitter Lesson versus The Garbage Can": https://www.oneusefulthing.org/p/the-bitter-lesson-versus-the-garbage
- Narayanan and Kapoor, "AI as Normal Technology": https://www.normaltech.ai/p/ai-as-normal-technology
- The full dataset, with a source for every coded part, is in the accompanying spreadsheet.
