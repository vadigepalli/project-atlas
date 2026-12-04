# Prior art: close-reading notes

Read 3 December 2026 from the full pages / PDFs (not snippets). Raw downloads and extracted text are in
`/tmp/claude-0/-home-user/a86018d3-d213-5524-9560-8886c3791903/scratchpad/priorart_dl/` (session scratch; not durable).

Conventions
- "Quote" = copied character-for-character from the fetched text. Curly quotes/dashes are as on the page.
- "Evidence" distinguishes what the piece measured itself from what it cites second-hand.
- Access status is stated per item. Items 1-8, 10-13 were opened in full. Item 9 would not open at the URL given (apex domain did not resolve); the same post was opened at the `www.` URL returned by a web search. Item 3 has a members-only tail that was not readable.

Thesis being positioned (for reference): capability compounds faster than organisations absorb it, so the scarce asset is the rate of absorption, not model access; builds that compensate for model weakness lose value as models improve, while data/context access, tool integration, evals, process redesign and delegation governance gain value. Planned contribution: outcome tracking of ~60 named 2023-24 initiatives, coded by which component changed.

---

## 1. Bain & Company, "The AI-Native Enterprise: Absorption Is the New Advantage"

- URL: https://www.bain.com/insights/the-ai-native-enterprise-absorption-is-the-new-advantage-technology-report-2026/
- Access: opened in full (HTML).
- Authors (byline and page metadata): David Crawford, Anne Hoecker, Jue Wang, Chris McLaughlin (all Bain partners).
- Date: 29 September 2026 (page modified 25 November 2026). A chapter of Bain's Technology Report 2026.
- Central claim: lab release cycles now outrun enterprise uptake, so "absorption speed" has become the competitive variable. The answer is business-transformation discipline (process redesign, data/application modernisation) plus a model-agnostic "harness"; waiting for the technology to settle is a losing strategy.
- Evidence:
  - "10% to 25% EBITDA growth" for leaders and "as much as 90%" of enterprises stuck on tool deployment. Both are sourced only as "our experience suggests" / "Bain analysis" - no sample, method or denominator given.
  - "for every dollar spent on technology, four are spent on people and process" - client experience, unsourced.
  - Vendor absorption-enablement commitments, listed without citations: Anthropic ~$1.5B of joint ventures; OpenAI DeployCo >$4B; Microsoft $2.5B (Microsoft Frontier Company); AWS $1B FDE unit; Google Cloud $750M Gemini Enterprise transformation programme.
  - Compounding-error arithmetic: 97% per-step accuracy over 34 steps = 36%; 99% = 71% (checks: 0.97^34 = 0.355, 0.99^34 = 0.711). Illustrative, not empirical.
  - Named cases: HubSpot (agents "resolve more than 70% of support tickets"; Prospecting Agent "books nearly twice as many meetings as it did the previous year"); Klarna campaign production "six weeks down to seven days". No sources given on the page.
  - Figure 3 (open vs closed model gap) is sourced to Epoch AI's Epoch Capabilities Index. Figure 4 (stated barriers) is "Bain GenAI Survey 2026" (no n on page). Organisational-barrier claim leans on "a 2025 study by the Massachusetts Institute of Technology" (not named; presumably the NANDA report).
  - Earnings-call quotes from Alex Karp (Aug 2026) and Satya Nadella (Jul 2026) on swappable models.
- Coined / promoted terms: "absorption speed", "absorption enablement", "AI absorption"; "harness" (for the application/orchestration layer); "AI-native workflows"; "pave the goat trails"; "learning system".
- Quotes:
  1. "The new competitive variable is absorption speed, the pace at which companies can put AI to work"
  2. "the major labs and platforms are speeding up their release cycles faster than most enterprises can absorb them. That gap has turned enterprise absorption itself into a competitive variable."
  3. "The companies pulling ahead are not the ones with the best models; they are the ones that have learned to absorb and act faster than their competitors."
  4. "First, the boundary of the model will continue to evolve as capabilities in today’s harness are incorporated into the model and run natively."
  - Also useful: "How well an enterprise assembles this harness determines how fast it can absorb new AI capability and compound its gains." and "because those investments are required regardless of how the technology evolves, waiting for the dust to settle is a losing strategy."
- Relation to thesis: Bain states the headline claim almost verbatim (capability outruns absorption; absorption, not model quality, is the advantage). It also asserts, in one sentence, that people/process/data investments hold their value "regardless of how the technology evolves". It does not classify builds into depreciating vs appreciating, does not say compensating builds lose value (it only notes the harness/model boundary moves, and tells readers not to let that stall them), offers no measurement of absorption rate, and tracks no initiatives over time. It explicitly declines the "model layer is commoditising" conclusion.

## 2. InformationWeek, "AI Models Depreciate. Business Context Is a Compounding Asset."

- URL: https://www.informationweek.com/data-management/ai-models-depreciate-business-context-is-a-compounding-asset-
- Access: opened in full (HTML).
- Author: Manish Sood, founder, chairman and CEO of Reltio. The page is labelled "Sponsored by Reltio"; the structured-data author field is empty and the byline appears only in the "About the Author" block. This is vendor-sponsored content, not InformationWeek editorial.
- Date: 4 November 2026.
- Central claim: a company's own trained/fine-tuned model is a depreciating asset; its resolved, governed, continuously maintained business context ("context intelligence") appreciates with use and should be funded as capital ahead of agents.
- Evidence (all second-hand or anecdotal):
  - Harvard Business Review Analytic Services survey sponsored by Reltio: 94% exploring/implementing agentic AI; 15% say data foundation "very ready"; 94% rank data trustworthiness most critical, 39% "highly proficient". Sample size not given.
  - Gartner predictions: 60% of AI projects lacking AI-ready data abandoned through 2026; >40% of agentic AI projects cancelled by end 2027; "up to 80% higher agentic AI accuracy and up to 60% lower costs" by 2027 for semantics-first organisations.
  - "A 2025 MIT study found that 95% of enterprise generative AI pilots had produced no measurable P&L impact." EXL: 92% of insurance carriers say data is a challenge.
  - Two unnamed customer anecdotes (a regional US insurer with ~100,000 conflicting records routed to ~2,500 agencies; a global manufacturer unifying 20+ systems). A later paragraph refers to "Shelter" asking five questions before an agent acts; this is probably the insurer, but the article does not say so.
  - "Figure 1: AI models depreciate, enterprise context compounds in value" is a schematic (dashed vs solid line), not data.
- Coined terms: "context intelligence"; "context as capital"; "Make autonomy something agents earn" (five-question test).
- Quotes:
  1. "Model capability behaves like a depreciating asset."
  2. "It is the part of the AI stack a competitor cannot download or license, and it is where I see most enterprises underinvesting."
  3. "Companies that keep chasing the next model will keep resetting the clock. Those that invest in context will find that every agent they deploy makes the next one smarter, cheaper, and more trustworthy."
  4. "An agent that fails any of these is not ready, however capable the model."
- Relation to thesis: asserts the depreciate/compound split for one pair only (own model vs context). No estimate of either rate. Note the depreciating asset here is the enterprise's own trained or fine-tuned model, not scaffolding built around a vendor model.

## 3. Tian Pan, "The Two-Speed Roadmap: Planning AI Features When the Model Floor Moves Every Quarter"

- URL: https://tianpan.co/blog/2026-06-18-the-two-speed-roadmap-planning-around-the-model-floor
- Access: public portion opened in full (introduction through "The Takeaway"). The page then shows "The rest is for members." - anything behind that wall was NOT read.
- Author: Tian Pan (personal blog, TianPan.co). Date: 18 June 2026.
- Central claim: every feature built around a model is either a "compounding bet" (worth more as models improve: proprietary data pipelines, integrations/credentials, eval suites, customer context) or a "depreciating bet" (a workaround for a current model limit: prompt chains, orchestration frameworks, output parsers). Plan them on separate tracks, build the second kind disposably with a written removal trigger, and add a durability column to the roadmap.
- Evidence: none of its own. Release-cadence figures (six-month cadence 2023 to mid-2025; roughly every four weeks by Q1 2026; five labs within thirteen days; "fourteen-plus substantive frontier releases per quarter") are stated without sources. METR is cited loosely ("roughly doubling every several months"). One historical example (reasoning scaffolding absorbed into models) and a secondhand reference to the LlamaIndex team. It is an engineering-planning essay aimed at product teams.
- Coined terms: "two-speed roadmap"; "model floor"; "compounding bets" / "depreciating bets"; "slow track" / "fast track"; "the six-month test"; "removal trigger" / "disposal criteria"; "durability under model improvement" (as a fourth prioritisation axis).
- Quotes:
  1. "Compounding bets get more valuable as models improve. These are the things the model can't do for you no matter how smart it gets, because they aren't capability problems — they're access and context problems."
  2. "Depreciating bets get less valuable as models improve. These are workarounds for present-day model limitations."
  3. "You are, in effect, racing the model's roadmap — and you will lose."
  4. "A workaround with a written expiration date is a tool; the same workaround without one is technical debt that nobody has permission to remove."
  - Also: "A fast-track feature that ran for four months, served customers, and got deleted in an afternoon is a win, not waste."
- Relation to thesis: this is the closest prior statement of the depreciating-vs-appreciating split, with nearly the same lists (data access, integrations, evals, context on the durable side; prompt engineering, orchestration, parsers on the disposable side). What it does not contain: process redesign or governance for delegation as durable assets; any organisational/absorption argument (unit of analysis is a product team's roadmap, not an enterprise); any data. It is a forward-looking planning heuristic, not a test of whether the split held.

## 4. Quantium, "Your AI can do more than your organisation knows how to ask for"

- URL: https://quantium.com/your-ai-can-do-more-than-your-organisation-knows-how-to-ask-for/
- Access: opened in full (HTML; ~720 words).
- Author: no named individual; metadata gives "Quantium Editor". Date: 31 March 2026 (modified 23 October 2026).
- Central claim: the "capability overhang" between frontier systems and enterprise deployment is widening; restricting AI to small pilot groups suppresses the usage signal that shows where value is, so deploy broadly.
- Evidence: a four-day study tour of San Francisco/Silicon Valley (meetings with OpenAI, Anthropic, Google, AWS, Perplexity, Zoom, a16z, Menlo Ventures) with executives from Cochlear, Commonwealth Bank, Hays, MinterEllison, Nine, Origin Energy, Qantas, Suncorp, Ticketek. Second-hand figures: Menlo Ventures "AI now captures 6% of the global SaaS market"; "40% of production code across Cursor’s enterprise customer base is now written by AI"; Anthropic "the majority of its 300,000-plus business customers are still operating near the base of the deployment curve". An unattributed "OpenAI leader" quote. No data of its own.
- Terms: "capability overhang" (explicitly attributed to "the industry", not coined here).
- Quotes:
  1. "Enterprise AI capabilities have outpaced enterprise deployment, and the distance is growing every quarter."
  2. "The bottleneck is no longer the technology. It is the bridge between what AI can do and what people and organisations have learned to ask of it."
  3. "Selective pilots suppress that signal. Broad deployment creates it."
  4. "Every quarter of under-deployment compounds the distance, not in missed productivity alone, but in the usage data, high-value applications, and organisational capability that accumulates only through committed use."

## 5. Accenture, "From early impact to enduring advantage: The intelligent superhighway you need to unlock value from AI"

- URL: https://www.accenture.com/content/dam/accenture/final/accenture-com/document-fy26/q3/Accenture-Impact-to-advantage.pdf
- Access: opened in full (PDF, 41 pages).
- Authors: Manish Sharma (Chief Strategy and Services Officer) and Senthil Ramani (Chief Offerings and Products Officer), plus 12 named contributors and a research/editorial team. Note the report's actual title differs from the file name.
- Date: copyright 2026; PDF created 7 April 2026; cites the January 2026 Pulse of Change survey. No publication date printed on the document.
- Central claim: "five truths" - financial impact is backloaded; most organisations are not operationally ready; success comes from foundations (data, digital core, governance); value depends on reinventing talent and work; a new operating model is needed. Three phases: Siloed AI, Structural AI, Systemic AI.
- Evidence:
  - Pulse of Change survey, January 2026, 3,650 executives, 20 industries, 20 countries: 86% plan to increase AI investment in 2026; "only 21% report redesigning end-to-end processes with AI at the core".
  - "some 6,000 AI engagements" (experience base); "About 70% of technology budgets still support legacy systems"; "fewer than one in five organizations have modernized their data, platforms, governance and talent systems enough to support broad deployment"; one-third of 1,320 executives say talent strategy is fully integrated with AI strategy; ">40%" upskilling vs "fewer than 10%" redesigning roles.
  - Timing claims from Accenture's own analysis: enterprise modernisation "takes 12 months or more"; "banks typically require 9–18 months to stand up foundational capabilities" before a first use case reaches production, with performance improvements "three to six months later".
  - Named cases: Ecolab, NatWest, BBVA; unnamed regional bank (11 workflows, up to US$700M target), energy provider (90% reduction in analysis time), food company ("transformation escrow account").
  - Gartner forecasts quoted for agentic AI adoption timing.
  - Method note: "Internal analysis used GPT-based agents to examine an extensive corpus" of filings, transcripts and case studies, plus four earlier Accenture reports.
- Coined terms: "intelligent superhighway"; "Siloed AI / Structural AI / Systemic AI"; "agentic operating procedures"; "transformation escrow account"; "value office"; "reinvention-ready digital core".
- Quotes:
  1. "AI is advancing faster than organizations can absorb it."
  2. "Systemic readiness has become the binding constraint."
  3. "The breakthrough did not come from better algorithms, but from an operating model capable of absorbing intelligence at scale."
  4. "Leading companies understand this. They do not move faster; they move deliberately."
  - Also: "Companies pulling ahead are not chasing the latest model. They invest in the conditions that allow any model to perform" and "Capital is frontloaded while returns appear only after foundations mature."

## 6. Forrester, "AI Reinvention Is A Race Enterprises Are Still Learning To Run"

- URL: https://www.forrester.com/blogs/ai-reinvention-is-a-race-enterprises-are-still-learning-to-run/
- Access: opened in full (HTML blog, ~1,370 words).
- Authors: Frederic Giron (VP, Senior Research Director; lead, written in first person), Charlie Dai, Leslie Joseph, Sam Higgins (VPs, Principal Analysts).
- Date: 31 August 2026.
- Central claim: adoption is outpacing organisational adaptation; value appears at the process level; "work systems" are the new unit of transformation; the enterprise's race is to build structures, skills, controls and management practices, not to track the labs.
- Evidence: reflections on Forrester's AI Forums in Singapore and Sydney ("close to 400 business and technology leaders"). Case details as told by speakers: Grab legal NDA pilot - first-pass review "from 60 minutes to 2 minutes across 104 NDAs", finance pilot cut monthly close time 10%; DBS "GenAI Flock" gateway "more than 300 billion tokens each month"; Lendi Group "Guardian" agent swarm with "roughly 350 reusable tools", parts of the journey "in as little as 10 minutes", "a reported 25% improvement in lead conversion"; CLP Power, Canva. No survey data in the post.
- Terms: "AI absorption"; "control planes"; "work systems" as "the new unit of transformation"; "context engineering"; "AIQ" (artificial intelligence quotient); "cognitive operating model".
- Quotes:
  1. "AI capability is advancing faster than most organizations can absorb."
  2. "Operating models determine AI absorption."
  3. "Wider access to models, agents, and harnesses will make technology increasingly abundant. The differentiator will become an organization’s capacity to direct that intelligence toward customer and business outcomes, redesign work around it, and govern the resulting system with confidence."
  4. "Frontier labs will continue to move quickly, model capabilities will continue to improve, and tech vendors will continue to close gaps in the enterprise stack. Enterprises have a different race to run."

## 7. Ethan Mollick, "The Bitter Lesson versus The Garbage Can"

- URL: https://www.oneusefulthing.org/p/the-bitter-lesson-versus-the-garbage
- Access: opened in full (HTML).
- Author: Ethan Mollick. Date: 28 July 2025.
- Central claim: poses, without resolving, whether Sutton's Bitter Lesson applies to organisations. If agents trained on outcomes can find their own route through undocumented processes, then process mapping, hand-built agent scaffolding and even operational-excellence moats matter less than expected; if the "Garbage Can" wins, they still matter.
- Evidence: argument plus one informal comparison (same charting prompt to Manus, hand-crafted, vs ChatGPT agent, outcome-trained); Huising's process-mapping study; "43% of American workers have used AI at work" (linked survey); a METR time-horizon chart ("This is with an 80% success threshold").
- Terms: applies Sutton's "Bitter Lesson" and the "Garbage Can Model" of organisations to enterprise AI.
- Quotes:
  1. "“Carefully crafted,” “bespoke,” “incorporates hard-won knowledge” — exactly the kind of work the Bitter Lesson tells us to avoid because it will eventually be made irrelevant by more general-purpose techniques."
  2. "The effort companies spent refining processes, building institutional knowledge, and creating competitive moats through operational excellence might matter less than they think."
  3. "If AI agents can train on outputs alone, any organization that can define quality and provide enough examples might achieve similar results, whether they understand their own processes or not."
  4. "Or it might be that the Garbage Can wins, that human complexity and those messy, evolved processes are too intricate for AI to navigate without understanding them."
- Relation to thesis: the strongest source for the objection that process redesign and context work may themselves be obsoleted. Note what survives even in Mollick's Bitter-Lesson world: the ability to "define quality and provide enough examples" - i.e. evals.

## 8. Ethan Mollick, "The Organizational AI Gap"

- URL: https://www.oneusefulthing.org/p/the-organizational-ai-gap
- Access: opened in full (HTML).
- Author: Ethan Mollick (framework credited jointly to Dr. Lilach Mollick). Date: 30 November 2026 - three days before this reading.
- Central claim: AI is a "single-player" technology in a "multiplayer" world; small teams become 10-100x more productive while their organisations cannot coordinate around them. A 2x2 (AI as entity vs tool; sustaining vs disruptive) gives four approaches: AI as teammate, shared skills, dark/twilight factories, organisational operating system.
- Evidence: conversations with executives (anecdotal); a Google study placing an AI teammate on 20+ teams for five months; a Stanford-led benchmark on teammates pushing self-interest; research that useful skills buried in large libraries go unused; an OpenAI comparison in which the same skills helped an older model generation "by a lot" and a newer one less; vendor guidance shifting from detailed skills (early 2026) to trimmed ones (by September 2026); Uber's biggest wins from skills that opened internal documents and data; Anthropic interviews at 58 companies ("over half of the uses of AI they heard about paid off as more output"); his own 25,000-agent project (2.5 million lines of code).
- Caution: the post states in passing that "a mathematician working with Anthropic’s newest model proved the Riemann Hypothesis". This was read on the page but not independently verified; do not repeat it without a primary source.
- Terms: "single-player" vs "multiplayer" AI; "twilight factory" (vs "dark factory"); "organizational operating system"; "infinite span of control"; Leadership/Lab/Crowd (reused).
- Quotes:
  1. "We now have a world where AI ability is increasing rapidly, but organizations are struggling to take advantage of that capability."
  2. "Today, a company where 10,000 people each have a powerful AI simply has 10,000 private AI accounts. There is no organizational advantage."
  3. "A second problem is that, as models get better, skills start to have less influence over the AI."
  4. "I suspect that the durable value of skills will increasingly come from giving the AI guidance on how to work with an organizations systems and culture." [sic]
  - Also: "The agents are getting better at working without us faster than they are getting better at working with us" and "A company whose AI gives the same answers as everyone else’s has competed away its own moat."
- Relation to thesis: quote 3 plus the OpenAI skills comparison is direct evidence that an "organisational" investment (codified how-to instructions) depreciates with model quality, while quote 4 and the Uber example support the access/context side.

## 9. Ethan Mollick, "Making AI Work: Leadership, Lab, and Crowd"

- URL given: https://oneusefulthing.org/p/making-ai-work-leadership-lab-and - COULD NOT OPEN (the apex domain did not resolve from this environment, via both WebFetch and curl).
- Opened instead, in full, at the URL returned by a web search: https://www.oneusefulthing.org/p/making-ai-work-leadership-lab-and
- Author: Ethan Mollick. Date: 22 May 2025.
- Central claim: individual AI gains do not become organisational gains without organisational innovation, which cannot be bought from consultants or vendors. Three components are needed: Leadership (vision, incentives, permission), the Crowd (employees discovering uses; "Secret Cyborgs" who hide them), and the Lab (a small ambidextrous team that distributes the Crowd's finds, builds internal benchmarks, and builds prototypes that do not work yet).
- Evidence (cited, not original): Danish knowledge-worker study (AI halved working time on 41% of tasks; 65% of marketers, 64% of journalists, 30% of lawyers had used AI at work); US worker survey (use at work over 30% in December 2024, 40% in April 2025; self-reported 90-minute tasks cut to 30); "no major impact on wages or hours worked as of the end of 2024"; official chatbot use "maxes out at 20% or so of workers" while "over 40% of workers admit using AI at work" (his observation across companies).
- Terms: "Leadership, Lab, and Crowd"; "Secret Cyborgs"; "vibe benchmarked"; "vibework".
- Quotes:
  1. "AI use that boosts individual performance does not naturally translate to improving organizational performance."
  2. "But the muscles for organizational innovation inside companies have atrophied."
  3. "Nobody has special information about how to best use AI at your company, or a playbook for how to integrate it into your organization."
  4. "Build it and see where it fails. Then, when a new model comes out, plug it into what you built and see if it is any better."
  - Also (on depreciation of prompting skill): training in "prompting techniques (which are valuable but getting less important as models get better at figuring out intent)".

## 10. Arvind Narayanan and Sayash Kapoor, "AI as Normal Technology"

- URL: https://www.normaltech.ai/p/ai-as-normal-technology
- Access: opened in full (HTML; ~15,000-word essay with notes).
- Authors: Arvind Narayanan and Sayash Kapoor. Date: 15 April 2025 (Substack post; the paper version is published by the Knight First Amendment Institute).
- Central claim: AI's economic and social effects will arrive over decades because invention, innovation (application development) and diffusion run on different clocks, each with speed limits. Diffusion is bounded by how fast people, organisations and institutions change, and in high-consequence tasks by safety and regulation.
- Evidence: historical (Paul David on electrification - dynamos "everywhere but in the productivity statistics" for nearly 40 years); a US survey showing 40% of adults used generative AI in August 2024 but only "0.5%-3.5% of work hours (and a 0.125-0.875 percentage point increase in labor productivity)"; Epic's sepsis model missing two thirds of cases; self-driving cars taking two decades; the authors' earlier review of predictive-AI use in consequential domains. No new data.
- Terms: "AI as normal technology"; invention / innovation / diffusion; "speed limits"; "capability-reliability gap"; "innovation-diffusion lag".
- Quotes:
  1. "Thus, the speed of diffusion is inherently limited by the speed at which not only individuals, but also organizations and institutions, can adapt to technology. This is a trend that we have also seen for past general-purpose technologies: Diffusion occurs over decades, not years."
  2. "This was not just technological inertia; factory owners found that electrification did not bring substantial efficiency gains."
  3. "Even if a new AI-based product is instantly released online for anyone to use for free, it takes time to for people to change their workflows and habits to take advantage of the benefits of the new product and to learn to avoid the risks." [sic]
  4. "In general, much knowledge is tacit in organizations and is not written down, much less in a form that can be learned passively. This means that these developmental feedback loops will have to happen in each sector and, for more complex tasks, may even need to occur separately in different organizations, limiting opportunities for rapid, parallel learning."
- Relation to thesis: agrees that absorption is the constraint but treats the slow rate as normal, partly safety-driven and often economically sensible, rather than as a gap to be closed quickly. Best source for "slow absorption is rational".

## 11. Drew Breunig, "Does the Bitter Lesson Have Limits?"

- URL: https://www.dbreunig.com/2025/08/01/does-the-bitter-lesson-have-limits.html
- Access: opened in full (HTML).
- Author: Drew Breunig. Date: 1 August 2025 (a direct reply to item 7).
- Central claim: the Bitter Lesson holds where objectives are crisply measurable and the domain can be represented as data; organisations fail both conditions, and compute is a constraint, so hand-built, domain-specific logic often wins in practice.
- Evidence: Stockfish (a small purpose-built network inside a conventional search engine overtook Leela, the pure deep-learning engine); OpenAI o3's ARC-AGI-1 result at a reported ~$30,000 per task versus Sapient's Hierarchical Reasoning Model scoring 40.3 with 27 million parameters (he notes the ARC score was not yet independently verified).
- Terms: none coined; links his earlier phrase "the model might eat your stack".
- Quotes:
  1. "Most organizations I’ve encountered have an incredibly hard time defining their objectives firmly and clearly, if they’re able to at all."
  2. "We can easily model chess and annotate images, but modeling workplace dynamics is much harder."
  3. "Consider where the model might eat your stack, but don’t be afraid to thoughtfully apply custom, human-crafted logic or embrace non-general models to get the job done."
  4. "And remember: compute is a constraint. Don’t let the bitter lesson stand in the way of actually running your tool. Slightly less accuracy at a fraction of the cost is often the best way."
- Relation to thesis: supports the durability of evals/objective definition and data representation (they are the precondition for the Bitter Lesson to apply at all), and cautions against treating all compensating builds as waste.

## 12a. Fabricio F. Costa, "The Deployment Wall: A Diagnostic Framework and Instrument for Enterprise AI in the Deployment Era"

- URL: https://arxiv.org/pdf/2607.29089
- Access: opened in full (PDF).
- Author: Fabricio F. Costa (HCLTech; sole author; "The views expressed are the author’s own"). arXiv:2607.29089v1 [cs.CY], submitted 31 July 2026; document dated 3 August 2026.
- Central claim: enterprise AI has entered a "Deployment Era" in which advantage comes from removing organisational and architectural friction, not from model intelligence; the moat has moved from the model layer to the "seam layer".
- Evidence: explicitly "a conceptual and design-oriented contribution rather than an empirical study". Two sources: the author's own participant observation, and a synthesis of published surveys (MIT Project NANDA 2025 - 150 interviews, ~350 surveys, 300 deployments, ~95% of pilots with no measurable P&L impact; RAND 2024; BCG 2025; S&P Global 2025; McKinsey 2025; Menlo Ventures 2025 - enterprise generative-AI spend tripled to ~US$37B). Several figures, including the survival funnel and the benchmark-convergence chart, are labelled "illustrative". One anonymised case: a global bank built a compliance assistant in a weekend, then spent "nine months and roughly US$2 million" on access-control and data mapping before abandoning it. Also "roughly 79% of Anthropic’s enterprise customers also pay for OpenAI" (cited spend data) and purchased platforms reaching production about twice as often as internal builds.
- Coined terms: "Deployment Wall" (six-stage value-leak model: model selection, integration, governance, workflow redesign, enterprise adoption, realised value); "seams" (data; identity and access; security and compliance; governance; change management; cost); "Seam Index" (0-12 score); "Deployment Debt" (financial, organisational, competitive); "Deployment Era" vs "Intelligence Era"; "consultant land-grab".
- Quotes:
  1. "The barrier is not intelligence. It is deployment."
  2. "The model is table stakes; the wall is the work."
  3. "If the binding constraint is intelligence, then patience is the correct strategy and today’s investment is merely early."
  4. "very small organizations with simple data estates and few compliance obligations may face materially lower seam burden, and for them model quality may indeed be the more decisive variable."
  - Also: "as tooling matures and platforms absorb more seams by default, the absolute height of the wall should fall even as its structure persists." and "This convergence is not a claim that models have stopped improving; they continue to advance. It is a claim about marginal competitive value."
- Relation to thesis: explicitly ties the argument to Cohen and Levinthal's "absorptive capacity" and to Teece's complementary assets - both should be cited in the report as the academic lineage of "absorption". Its research agenda calls for the missing empirical work: "assemble a cross-industry panel of initiatives" and "study deployment debt longitudinally". It does not do either.

## 12b. Yukun Zhang, Tianyang Zhang, Qiqi Xu, "The Economic Depreciation of Artificial Intelligence Capital"

- URL: https://arxiv.org/pdf/2601.12339
- Access: opened (PDF, ~30,000 words). Abstract, introduction, data section, the three "facts" and the summary of rates were read closely; the demand-system derivation and appendices were skimmed.
- Authors: Yukun Zhang (The Chinese University of Hong Kong), Tianyang Zhang (University of Macau), Qiqi Xu (Renmin University of China). arXiv:2601.12339v2 [econ.GN]; the version served is v2, dated 1 December 2026 (document date 2 December 2026); the identifier indicates first submission in January 2026. Figures may differ from v1.
- Central claim: model versions are capital that depreciates purely by obsolescence, at rates far above accounting conventions, and the rate is predictable from rivals' capability growth.
- Evidence and method: weekly panel, 2024-2026, of every model version sold on OpenRouter (tokens served, per-token list prices), linked to Artificial Analysis capability scores, reconstructed from Internet Archive captures. Discrete-choice demand system.
  - A frontier version's revenue share "halves within twelve weeks of its launch ramp and falls by 96 percent in its first year"; three quarters lost after twenty weeks. Regression estimate 0.070 log points per week for frontier versions (half-life ten weeks), 0.061 for all versions.
  - Retirement announced after a median of eleven months, serving stopped after sixteen.
  - Newer rival versions take four fifths of lost share; own successors a tenth to a third; price competition "almost nothing".
  - Versions depreciate at 3.2 log points a year; a developer's carried-forward capability lead at 0.5-0.7 log points a year. Net investment in versions is "a seventh to a quarter" of gross.
  - Implied rate is "four to eighteen times" the rates used for software, R&D and hardware (BEA software lives of 3-5 years imply 33-55% a year).
  - Quality-adjusted (hedonic) price of inference falls "at 71 percent per year, a halving time of under seven months"; matched-model list prices fall 14% a year unweighted and rise ~11% token-weighted, i.e. the decline comes through entry, not price cuts. Market revenue grows by about 2.5 log points (about twelvefold) a year.
  - Decay varies by use "by a factor of four": programming half-life about nine weeks; role-play about seven months; "within translation it does not decay at all".
  - Important nuance: the 96% figure is a fall in share, not in revenue. Against a market growing about twelvefold over a frontier version's first year, "the revenue level of the median frontier version that is still sold a year later is about unchanged on the platform, 8 percent lower".
  - Context cited: four largest US cloud providers planned about $325B capex in 2025, forecasts above $500B for 2026 (Bloomberg Opinion, Goldman Sachs).
- Limits stated by the authors: OpenRouter buyers are switch-prone application developers; "large enterprises with negotiated contracts and developers’ own consumer products are absent"; "enterprise deployments with validated integrations migrate more slowly."
- Terms: "version capital" vs carried-forward "capability"; "Red Queen" framing; depreciation "on contestable revenue".
- Quotes:
  1. "A trained model does not wear out, yet its revenue share collapses within months."
  2. "A firm that stops improving its model does not keep its position; it loses value at the rate the frontier advances."
  3. "Our buyers are therefore the most price- and capability-sensitive segment, and our rates are those at which a model loses value among buyers who can leave."
  4. "enterprise deployments with validated integrations migrate more slowly."
- Relation to thesis: this is a depreciation rate for models, measured on the supply side. It says nothing about enterprise builds. It is the natural benchmark against which a build half-life from the 60-initiative dataset could be compared, and quote 4 is a published acknowledgement that enterprise switching is slower than the market rate - i.e. an absorption lag.

## 13. Elisa Pereira, Alvin Wang Graylin, Erik Brynjolfsson, "The Enterprise AI Playbook: Lessons from 51 Successful Deployments"

- URL: https://digitaleconomy.stanford.edu/app/uploads/2026/03/EnterpriseAIPlaybook_PereiraGraylinBrynjolfsson.pdf
- Access: opened (PDF, 116 pages, ~22,000 words). Front matter, methodology, the eleven headline findings, the agentic, data and model-choice chapters and the conclusion were read closely; individual case-study write-ups were skimmed.
- Authors: Elisa Pereira, Alvin Wang Graylin, Erik Brynjolfsson (Stanford Digital Economy Lab). Cover date "Stanford University · April 2026" (the file sits in a /2026/03/ upload path).
- Central claim: among deployments that succeeded, the differentiator was the organisation, not the model.
- Evidence and method: 51 cases from 41 organisations, 7 countries, 9 industries, "over a million employees"; at least one structured 60-minute interview per company plus internal documents; interviews August 2025 to February 2026; cases anonymised; scored on four maturity dimensions. Cross-sectional and retrospective - each case was examined once. Stated limitations: self-reported data and "selection bias toward positive outcomes".
  - 77% of the hardest challenges were "invisible costs" (change management, data quality, process redesign).
  - 61% of successful projects had at least one prior failed attempt (the preface says "Two thirds").
  - Escalation-based oversight: 71% median productivity gain vs 30% for approval-based.
  - Staff functions (Legal, HR, Risk, Compliance) were the most frequent source of resistance at 35%, end users 23%.
  - Headcount reduction was the largest outcome in 45% of deployments.
  - Agentic implementations: 20% of cases; 71% median productivity gain vs 40% for high automation.
  - Only 6% had data fully ready for AI; models "unlocked previously inaccessible data in 88% of cases".
  - Model choice "fully interchangeable" in 42% of implementations; among routine tasks 71% interchangeable and none critical; among advanced tasks 18% commodity and 35% critical. More than two thirds of those who discussed selection chose on capability, not cost.
  - Second-hand: Productivity J-Curve (up to $10 of intangibles per $1 of tangible tech investment); MIT NANDA 95%; McKinsey 62% experimenting with agents vs 23% scaling; Anthropic API success rates below 50% for tasks of about 3.5 hours; OpenAI 320x year-on-year growth in reasoning tokens; open models at ~90% of proprietary performance at about one sixth of the per-token price (Artificial Analysis; OpenRouter/a16z 100-trillion-token study); METR time horizons.
- Terms: "productivity fork"; "escalation-based" vs "approval-based" oversight; "commodity boundary"; "Proof of Concept Factory" (attributed to Accenture); "tokenomics".
- Quotes:
  1. "Same technology, same use cases, vastly different outcomes. The difference was never the AI model. It was always the organization."
  2. "The durable advantage is in the orchestration layer, not the foundation model."
  3. "Messy data is not a blocker if you design around it. LLMs fixed many of the data problems they were supposed to struggle with. Store everything, connect it, and let the models do the cleaning."
  4. "Among advanced tasks, only 18% treated it as commodity while 35% saw it as critical."
  - Also: "in every case we could track, the same executive who oversaw a failed attempt led the one that worked." and the retail case: "“We ended up redeveloping the same code in Claude. And we cancelled the contract and we have our own proprietary solution.”"
- Relation to thesis: the nearest thing to a named-case empirical base, but it is anonymised, success-selected and observed once. It records prior failures retrospectively rather than following initiatives forward, and does not code which component changed.

---

## Additional search: cohort tracking and build half-life

Three web searches were run on 3 December 2026 (named-initiative follow-up studies; half-life/depreciation of AI builds; "what happened to" announced projects). Result: nothing found that follows a fixed cohort of named, publicly announced enterprise AI initiatives forward in time, and nothing that estimates a half-life or depreciation rate for enterprise AI builds (scaffolding, RAG pipelines, harnesses). A search cannot prove absence; working papers and paywalled analyst research would not necessarily surface.

Nearest items, all opened:

- NextGen Coding Company, "Enterprise AI Adoption Benchmark 2026" (published 5 March 2026, updated 11 August 2026). https://www.nextgencodingcompany.com/press-kit/reports/enterprise-ai-adoption-benchmark-2026.pdf
  - 184 initiatives "tracked from pilot through production", January 2025 to March 2026, United States, coded by use case, time to production and primary blocker. Drawn from the vendor's own engagements, audits and recovery post-mortems; anonymous; a three-page press-kit document with minimal method. Pilot-to-production: document extraction 48% (12 weeks median), internal knowledge assistant/RAG 36% (10 weeks), customer-facing support agent 22% (22 weeks), forecasting 27% (18 weeks), autonomous multi-step agents 9% (31 weeks). Budget shares for a shipped feature: data access/cleaning/permissions 29%, evaluation harness 24%, application and workflow integration 23%, security/audit/compliance 13%, model inference and infrastructure 6-11%.
  - Differs from the planned dataset: not named, not public announcements, a 2025-26 window, ends at "reached production", and does not record what was later rebuilt or retired.
  - Quote: "Enterprise AI pilots stall at data access and evaluation, well before model quality becomes the constraint."
- SFAI Labs, "Why AI Commoditization Will Erase 60% of Your 'Build' Decisions by 2027". https://sfailabs.com/guides/why-ai-commoditization-will-erase-60-of-your-build-decisions-by-2027
  - A vendor forecast, self-described as "an editorial decision framework" with "illustrative planning heuristics"; not a measurement. Predicts that agent orchestration scaffolding, RAG pipelines, eval test runners, prompt-versioning systems, model-routing infrastructure and AI observability tooling become buyable by Q4 2027, while proprietary data, domain-specific eval sets, workflow integrations and "institutional eval discipline" survive. Its token-price figures are unsourced. Notable because it places eval runners and model routing on the erased side - a split within "evals" between tooling (depreciates) and the definition of good (persists).
- Jared Watkins, "Deriving the AI Depreciation Curve" (August 2026). https://www.jaredwatkins.com/posts/2026/08/ai-depreciation-curve/ - GPU hardware economics (rental rate decaying at 0.11/yr, resale at 0.24/yr in his model). Not about builds.
- An EPRA journal paper on skill half-lives under generative AI appeared in results (https://eprapublishing.org/IJSA/hrd-investment-and-the-economics-of-skill-obsolescence-under-generative-ai/21517); it concerns human skills, was downloaded but not read closely, and is not relied on here.
- Aggregate abandonment statistics (Gartner, S&P Global, RAND, MIT NANDA) surfaced only through secondary write-ups in these searches; they are survey aggregates, not cohort follow-ups, and the primary reports were not opened in this pass.

Implication: the 60-initiative, component-coded follow-up appears to be unoccupied ground. The Deployment Wall paper explicitly lists a cross-industry initiative panel and longitudinal study as open research; the Zhang et al. paper supplies a model-side decay rate to compare against.

---

## Capability and cost trend numbers available in these pieces

| Number | Where stated | Original source | Notes |
|---|---|---|---|
| Frontier model version revenue share halves in 12 weeks; -96% in first year | Zhang, Zhang, Xu (12b) | Own estimate from OpenRouter + Artificial Analysis panel, 2024-26 | Switch-prone developer segment; enterprises absent |
| Quality-adjusted price of inference falls 71% a year (halving under seven months) | 12b | Own hedonic index | Decline is via entry; list prices of continuing versions do not fall |
| Inference marketplace revenue grows ~2.5 log points (about twelvefold) over a frontier version's first year | 12b | Own data | OpenRouter only; means the 96% share loss is roughly flat in revenue level for surviving versions |
| Version capital depreciates 3.2 log points/yr; carried-forward capability 0.5-0.7 | 12b | Own estimate | |
| Task time horizon doubling about every seven months since 2019, recently faster; about 15 hours as of early 2026 | Stanford playbook (13) | METR, "Measuring AI Ability to Complete Long Tasks", updated February 2026 | Go to METR for the success threshold; the playbook says "reliably" without stating it. Mollick's chart (7) uses an 80% threshold; Tian Pan (3) says only "every several months" |
| API success rates fall below 50% for tasks of about 3.5 hours of human effort | 13 | Anthropic (the playbook's reference [10]) | |
| 320x year-on-year increase in reasoning-token consumption; sector growth 11x/8x/7x | 13 | OpenAI enterprise report (reference [12]) | |
| Open models reach about 90% of proprietary performance at about one sixth the per-token price | 13 | Artificial Analysis; OpenRouter and a16z, "State of AI: An Empirical 100 Trillion Token Study", December 2025; an MIT analysis of OpenRouter data | |
| Open vs closed capability gap narrowing | Bain (1), Figure 3 | Epoch AI, Epoch Capabilities Index | Chart only; no figure in text |
| Enterprise generative-AI spend tripled in a year to about US$37B | Deployment Wall (12a) | Menlo Ventures 2025 | |
| Hyperscaler capex about $325B (2025), above $500B forecast (2026) | 12b | Bloomberg Opinion 2025; Goldman Sachs 2025 | |
| DBS gateway handling more than 300 billion tokens a month | Forrester (6) | DBS speaker at Forrester forum | |
| Frontier release cadence: six-monthly to roughly four-weekly by Q1 2026 | Tian Pan (3) | None given | Unsourced; do not cite as fact |
| 97% vs 99% per-step accuracy over 34 steps: 36% vs 71% | Bain (1) | Arithmetic | Illustration of why model quality still matters |

Absorption-side numbers for contrast: 21% redesigning end-to-end processes (Accenture, n=3,650); 9-18 months to stand up foundations in banks (Accenture); 61% of successes preceded by a failure and 77% of hardest challenges non-technical (Stanford, n=51); about 95% of pilots without measurable P&L impact (MIT NANDA, as cited by four of these pieces - the primary was not opened here); generative AI at 0.5%-3.5% of work hours in 2024 (Narayanan and Kapoor, citing a US survey).

---

## Counter-arguments: strongest statements found

1. Model access still matters
   - Bain: "in multistep agentic workflows, even modest differences in model accuracy can compound dramatically." and "leading model performance will remain valuable where intelligence matters most."
   - Stanford: "Among advanced tasks, only 18% treated it as commodity while 35% saw it as critical." Also: "for complex, long-horizon, or agentic workflows, model capability becomes a binding constraint."
   - Deployment Wall: for small organisations "model quality may indeed be the more decisive variable."
   - Zhang et al.: "A firm that stops improving its model does not keep its position; it loses value at the rate the frontier advances." (written about developers, but the same logic applies to a buyer locked to a stale model).
2. Slow absorption is rational
   - Narayanan and Kapoor: "This was not just technological inertia; factory owners found that electrification did not bring substantial efficiency gains." and "Diffusion occurs over decades, not years."
   - Accenture (a pro-speed source conceding the point): "Leading companies understand this. They do not move faster; they move deliberately." and "They scale only where the infrastructure allowed, and they refuse to scale where it does not."
   - Tian Pan's own logic implies an option value of waiting: workarounds are "work the labs are about to give away for free."
   - Deployment Wall states the condition under which waiting wins: "If the binding constraint is intelligence, then patience is the correct strategy and today’s investment is merely early."
   - Stanford: 61% of successes followed a failed attempt whose costs "never appear in the final ROI" - early movers pay tuition.
3. The "durable" investments may themselves be obsoleted
   - Mollick (7): "The effort companies spent refining processes, building institutional knowledge, and creating competitive moats through operational excellence might matter less than they think."
   - Mollick (8): "as models get better, skills start to have less influence over the AI."
   - Stanford on data preparation: "Store everything, connect it, and let the models do the cleaning."
   - Bain on integration/orchestration: "the boundary of the model will continue to evolve as capabilities in today’s harness are incorporated into the model and run natively."
   - Deployment Wall: "as tooling matures and platforms absorb more seams by default, the absolute height of the wall should fall".
   - SFAI Labs (forecast only) lists eval test runners and model routing among what is erased.
   - Rebuttal material: Breunig (11) - the Bitter Lesson needs a measurable objective and data representation, which is exactly what evals and context access supply; Mollick (8) quote 4 on what remains durable in skills.
