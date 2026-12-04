# Operator panel reaction: playbook and lab

**Verdict: "forward to my team" for the head of AI, "skim" for the CIO and CFO.** The thesis agrees with what operators already report, so the claim itself will not earn attention. The method, the cost-per-outcome worksheet and an experiment that is allowed to fail could.

I read nothing in the repository and wrote no files. Two sources could not be opened and are marked.

## 1. Grounding

1. **Deloitte, State of AI in the Enterprise 2026** (consultancy; press release opened). 3,235 director-to-C-suite leaders, 24 countries, fielded Aug–Sep 2025. Only 30% are redesigning key processes around AI; 37% use it with little or no process change. About three-quarters plan agentic AI within two years; 21% report mature agent governance. Only 25% have moved 40% or more of pilots to production. https://www.deloitte.com/us/en/about/press-room/state-of-ai-report-2026.html
2. **Accenture CIO Pulse, Nov 2026** (consultancy; page opened). 300 CIOs and IT leaders at companies above $1B revenue, 16 countries. 54% name governance and responsible-AI concerns as the top barrier to scaling; 53% cite data readiness and quality; 53% cite user adoption and training as the biggest execution barrier. 49% still run IT-operations agents with manual approvals. https://www.accenture.com/en/insights/ai-data/cio-pulse-survey
3. **Deloitte European CFO Survey, Autumn 2026** (consultancy; page opened). 1,170 CFOs, 12 countries; the outcomes question had N=600. Half of those asked could not identify a measurable AI outcome in finance. 41% have no formal framework for assessing returns. Top scaling barrier: data and technology infrastructure (37%). https://www.deloitte.com/emea/en/our-thinking/european-cfo-survey-autumn-2026.html
4. **BCG AI at Work 2026** (consultancy; press release opened). 11,749 workers, 14 markets; a worker survey, not an executive one. Respondents at companies redesigning workflows are 24 points more likely to report measurable business improvement. 30% say agents are integrated into workflows. Governance "still lags far behind the technology." https://www.bcg.com/press/3june2026-ai-reshaping-jobs-faster-than-companies-reshaping-work
5. **Gartner, June 2025** (analyst firm; primary page returned 403, read via SD Times). Predicts over 40% of agentic projects cancelled by end of 2027, citing cost, unclear value and weak risk controls. Poll of 3,412 webinar attendees, a convenience sample. Advises redesigning workflows over bolting agents onto legacy systems. https://sdtimes.com/agentic-ai/gartner-more-than-40-of-agentic-ai-projects-will-be-canceled-in-next-few-years/
6. **Mayfield CXO survey, Jan 2026** (venture investor's network survey; method not disclosed; page opened). 266 CXOs. 58% cite data readiness and quality as the top blocker; 42% say agents are in production. https://www.mayfield.com/the-agentic-enterprise-in-2026/
7. **Carnegie Mellon, TheAgentCompany** (academic; CMU news page opened). A simulated software company used as an agent benchmark; the best agent in the original release completed 24% of tasks. This is the closest prior art for "fictional company as test bed". https://www.cs.cmu.edu/news/2025/agent-company
8. **MIT NANDA, "GenAI Divide", 2025** (read only via Fortune; treat as secondary). About 5% of pilots show rapid revenue effect; the cause is attributed to workflow integration and a "learning gap", not model quality. Sample reported as 150 interviews, 350 survey responses, 300 public deployments. https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/

**UNVERIFIED (not opened, 503):** McKinsey State of AI 2025/2026. Search snippets say workflow redesign is the strongest correlate of EBIT impact and about 6% are high performers. https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai

**Where the thesis matches:** "organisation, not model" agrees with items 1, 4, 5 and 8, and agent governance and decision boundaries are a reported gap (items 1, 2).

**Where it does not:**
- The agreement cuts both ways: the claim is already the consultancy consensus.
- Operators name data readiness, legacy integration and adoption or training first (items 2, 3, 6). The five layers contain no data or integration layer and no adoption layer.
- CFOs lack a measurement framework at all (item 3). Part V addresses this directly, which makes it the best-matched section.

## 2. Persona reactions (role-play, not quotes)

### A. CIO, industrial/retail, heavy legacy

- **Past page 2?** Only if page 1 shows me the experiment result. "The organisation is the harness" is every consultancy deck I saw this year with a new metaphor.
- **New:** access versus authority versus accountability, stated as three separate things. My identity systems know access; nobody has written down authority in a form a machine can check. Also new: a rules program as baseline, because nobody selling to me ever shows that.
- **Common sense restated:** five layers, readiness assessment, 90-day plan.
- **Monday:** ask for the authority matrix on one workflow and find out how much of it exists only in people's heads.
- **Dismiss if:** the "machine-operable" configuration assumes clean master data and APIs. My blocker is forty years of ERP customisation. If the fictional company has no messy data, it is not my company.
- **Fictional result:** it would not move budget. It would move me if the mature baseline is honestly strong, the mess is real, and I can see the agent fail.
- **Lab:** one enterprise architect opens it once. A second visit happens only if they can load our own policy and events.
- **My question:** what does it cost, and in what order, to get from configuration two to three on SAP?

### B. Head of AI transformation, two years in

- **Past page 2?** Yes. I need language to explain to the board why a better model did not fix our pilots.
- **New:** the reconstruction of real past transactions as a discovery step, the decision classification, and cost per successful outcome. I report hours saved today, and my CFO does not believe it.
- **Restated:** Part I. I live it.
- **Monday:** run the seven steps on one stalled pilot and rewrite its business case per successful outcome.
- **Dismiss if:** the three configurations change five things at once and the paper calls it proof. Or if the machine-operable one wins everywhere; I would assume it was built to win.
- **Fictional result:** useful as a demonstration and a protocol I can copy, not as evidence. Show me dollars with variance across repeated runs, a second model, the failures, and the cases where the rules program wins.
- **Lab:** my team would use the side-by-side replay in a steering committee to show what "authority" means. They return if "change a policy and rerun" works, or if they can fork it for our domain.
- **My question:** who owns and maintains this layer, and how do I get the business to do the work when it is nobody's job?

### C. CFO/COO who funds it

- **Past page 2?** I go straight to Part V and the worksheet.
- **New:** cost per successful outcome with failure and rework cost included. A dollar-scored test with a no-AI baseline.
- **Restated:** everything else, to me.
- **Monday:** require a non-AI baseline and a per-outcome cost in every funding request.
- **Dismiss if:** the $412K-a-day figure is used as if it were evidence. It is an invented company with invented numbers.
- **Fictional result:** no. One real before-and-after workflow, even anonymised, is worth more than three configurations of fiction. Short of that, show me that the result survives when I change the assumptions.
- **Lab:** nobody in finance opens it.
- **My question:** what does building the machine-operable organisation cost, what is the payback, and does it beat simply buying a vendor tool?

## 3. Out of role

- **Most valuable:** the underwriting worksheet with the rules baseline; the access/authority/accountability split and the authority matrix; the seven-step method; and the experiment's design discipline, which is rarer than its result.
- **Least valuable:** Part I and the generic templates (readiness assessment, 90-day plan). The lab's "browse the company" has no return visit.
- **Missing:**
  - Data and integration reality, which is the blocker operators name first.
  - The cost and sequence of moving between configurations.
  - Ownership and upkeep of the organisational layer.
  - Adoption and change.
  - Any real-world anchor.
  - Transferability beyond one emergency-procurement workflow in offshore drilling.

## 4. Changes

1. **Lead with the experiment and its failures.** Put the result table on page 1, including where the rules program wins, where escalation was correct, and run-to-run variance. Add per-layer ablations so it is not one bundle.
2. **Price the transition.** Estimate the effort to make one workflow machine-operable, labelled as illustrative, and put it in the worksheet so the CFO sees cost against benefit.
3. **Make the lab portable.** Let a team enter its own authority matrix and events, or fork a template. Include legacy mess (stale, conflicting records) so the CIO recognises it. This is the only source of a second visit.

**Cut:** the 90-day plan and the per-layer readiness assessment. They are the most generic items and signal "another framework".

## 5. Blunt answer

**B forwards it to the team; A and C skim.** It reaches "change how we work" only for the authority matrix and the per-outcome underwriting, and only if the experiment shows honest losses and the transition has a price.