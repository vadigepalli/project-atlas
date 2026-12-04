# The AI Transformation Playbook: manuscript architecture

**Status: draft v0.1 for owner review, 2026-12-04. No chapter is drafted.**

Working title: *The AI Transformation Playbook*. Working subtitle: *Why the organisation, not the model, may decide what AI is worth, and how to test it.*

## The argument in five sentences

1. Models keep improving, yet what a company gets from them varies widely, so something other than the model is deciding the outcome.
2. Part of that something is the technical harness around the model. Part is the organisation itself: what it knows explicitly, how its work runs, who may decide what, where judgment is required and what it is currently trying to achieve.
3. That organisational part can be described precisely enough to be designed, and a method exists for finding where it is weak in a given workflow.
4. Whether it pays is an underwriting question with a unit (cost per successful outcome), not a matter of belief.
5. The claim can be tested: the same fictional company, the same events and the same model, with only the organisation changed. The playbook reports what happened, including where it did not go the way the author expected.

Sentence 5 is what distinguishes this from an opinion piece. If the experiment is not run by release, Parts I to V and VII still stand as a method, and Part VI is published as a protocol with that stated on its first line.

## Reader

The person accountable for AI results in an established company: a chief AI or digital officer, a transformation lead, or an operating executive who owns a function. They know the vocabulary and have run pilots. They do not need AI explained; they need a way to decide where to invest and a way to tell whether it worked.

## Structure

Each part lists: the question it answers, the content, the exhibits, the Atlas Lab link, what it depends on, and its risk.

### Executive perspective (2 pages)

- **Question.** What is the claim, why should I care, how do I use this document?
- **Content.** The opening case: a rig stops, a part is needed, and the same capable assistant produces a good or a bad outcome depending on what the company can tell it. The thesis stated as a hypothesis. A reading map: operators start at IV, sceptics at VI.
- **Depends on.** Written last.

### I. Rethinking AI transformation (5 pages)

- **Question.** Why do capable models not translate evenly into business results?
- **Content.** Four levels at which AI can be said to "work": the model, the task, the workflow, the enterprise. Why productivity proxies and use-case lists mislead. What the field evidence does and does not show, including evidence against simple productivity gains. Where the "harness" idea comes from, with credit to those who used it first, and what this playbook adds: treating the organisation as the thing to vary.
- **Exhibits.** The four levels. One table of field evidence with design and limits.
- **Depends on.** Claim ledger rows C06 to C09, C12, C15 to C19 reaching a usable status.
- **Risk.** Overclaiming novelty. Mitigation: prior-art paragraph written from `private/enterprise-ai-thesis/data/prior_art.md`.

### II. Understanding the enterprise (7 pages)

- **Question.** What must be understood about a business before AI is discussed?
- **Content.** Atlas as the worked example: how it makes money, what a stopped rig costs, the functions, who decides what, where information lives. The point for the reader is the method (start from the unit economics and the decisions), shown on a company small enough to hold in the head.
- **Exhibits.** Atlas on one page. The P&L with the downtime line. The decision and information map for one equipment failure.
- **Lab link.** Enterprise explorer.
- **Depends on.** `atlas/company-profile.md` (exists), `atlas/enterprise-spec.md` (draft).
- **Risk.** Reading like a company brochure. Keep to what later parts use.

### III. Designing the organisational harness (8 pages)

- **Question.** What exactly is the organisational part, and how would I describe mine?
- **Content.** Model, technical harness, organisational harness, outcome. The five layers (knowledge, process, authority, judgment, intent) each with: what it is, what it looks like when it is weak, the Atlas example. Access versus authority versus accountability. Four kinds of decision (rule execution, interpretation, bounded judgment, discretion) and what each implies for automation. Organisational debt and translation cost as the price of weakness. Roots in organisation theory, briefly and with citations.
- **Exhibits.** The nested diagram. The five-layer table for emergency procurement. The decision authority matrix filled in for Atlas.
- **Lab link.** Harness inspector: the same policy as a PDF, as a searchable record and as a rule that can be asked.
- **Depends on.** Enterprise spec sections 6 and 9; ledger rows C01 to C05.
- **Risk.** A framework with no evidence. Every layer must point to where Part VI tests it or state that it is untested.

### IV. Discovering and redesigning work (7 pages)

- **Question.** How do I find where to apply this in my own company?
- **Content.** The seven-step discovery method: outcome and baseline economics; reconstruct real past transactions including exceptions; map dependencies, owners and gaps; separate true business requirements from habits formed around human capacity; classify decisions; redesign the work and the harness together; test. Walked through on Atlas emergency procurement, before and after.
- **Exhibits.** One reconstructed transaction as a timeline with waiting time marked. Before and after workflow. Exception map.
- **Lab link.** Workflow explorer and transaction history.
- **Depends on.** Generated transaction history (Stage 0 of the experiment).
- **Risk.** Borrowing practitioner ideas without credit (ledger row C20).

### V. Underwriting the economics (6 pages)

- **Question.** How do I decide whether it pays, before and after?
- **Content.** Cost per successful outcome as the unit. What goes in: model and tool cost, human review, rework, failure cost, implementation and upkeep. Capacity freed versus cash saved. Why shared foundations (a published authority rule serves many workflows) change the sum. The Atlas case in dollars, every figure labelled as an assumption or as a simulated measurement.
- **Exhibits.** The underwriting worksheet filled in. A sensitivity chart.
- **Lab link.** Economics view driven by run records.
- **Depends on.** Experiment cost records for the measured version; otherwise assumptions only, labelled.
- **Risk.** Illustrative numbers being read as findings.

### VI. Experimenting with Atlas Industries (8 pages)

- **Question.** Does the claim hold when tested, and how far can the result be trusted?
- **Content.** Design: one company, three configurations, identical events, rule-computed answers, hypotheses written first. What changed between configurations and what did not. Results as measured. Failure review with traces. The rule-based baseline and what it implies. Limits, in a box, not a footnote. How to reproduce.
- **Exhibits.** The condition table. Paired results by scenario. Two traces of the same scenario side by side. Sensitivity to the time assumptions.
- **Lab link.** Experiment lab: replay recorded runs.
- **Depends on.** `experiments/protocol.md` stages 0 and 1.
- **Risk.** No results by the date. Fallback is fixed in advance: publish the protocol and the no-AI baseline, state plainly that agent runs are pending.

### VII. The transformation field guide (4 pages)

- **Question.** What do I do on Monday?
- **Content.** A 90-day sequence. Six templates: workflow discovery record, harness readiness assessment (evidence per layer, no invented maturity scores), decision authority matrix, underwriting worksheet, experiment plan, go/no-go criteria. Each shown filled in for Atlas.
- **Depends on.** Parts III to VI.

### References and research notes (3 pages)

Verified citations only, from `research/claim-ledger.csv`. Method notes. Synthetic data statement. Limits.

## Writing order

Value per page is not even. If time runs short, pages are cut from the bottom of this list:

1. VI (the experiment; unique to this work)
2. III (the framework the experiment tests)
3. II (the company the reader needs in order to follow VI)
4. IV (the method)
5. V (economics)
6. VII (templates)
7. I and the executive perspective (framing; shortest to write once the rest exists)

A smaller honest release is Parts II, III, VI and the references, about 25 pages, with the rest marked as forthcoming.

## Production

Markdown chapters in `manuscript/`, figures generated from data where possible, rendered to PDF by a script so that the document can be rebuilt. Page targets are for the designed PDF.

## Open questions for the owner

1. Voice: "I" or "we". Earlier notes say the piece is solo; the newer brief says "we" and mentions a group. This affects the byline and the acknowledgements.
2. The earlier co-authored book: cited once as earlier work, with none of its vocabulary. Confirm this still holds.
3. Title and subtitle.
