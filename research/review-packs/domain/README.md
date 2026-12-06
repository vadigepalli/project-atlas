# Atlas offshore/procurement domain review pack

Version 1.1 · prepared December 6, 2026 · proposed review before the December 18 release decision.

**Prepared, not conducted.** No domain reviewer has been recruited, contacted or recorded as completing this pack. External sharing requires the owner's separate authorization. These files contain fictional review cases and public-source references, not real operating instructions or employer material. The broader enterprise experience remains in scope; this review concentrates on the first executable procurement workflow.

## What we need from you

Please help us distinguish a useful simplification from a misleading one. Atlas is an invented drilling contractor with twelve rigs and a broader enterprise map. Its first executable example follows a component requirement through evidence, approval and a purchase or escalation. It conditionally calculates arrival and restoration, but does not operate equipment, arrange shipping, pay a supplier or authorize restart.

We need three separate judgments:

1. **Internal correctness:** given the stated fictional rules, do the decisions and arithmetic follow?
2. **Domain credibility:** are those rules a defensible abstraction for a clearly bounded teaching case? Which omitted facts could change the recommendation?
3. **Claim boundary:** what may readers infer, and what must the text or application explicitly exclude?

Agreement on the first question does not answer the other two. Please preserve disagreements and plausible alternative outcomes. We are not asking for certification, legal advice, endorsement of the application, approval of operational use or an assessment of AI performance.

## Proposed reviewer coverage

Seek at least two distinct perspectives where feasible: an offshore maintenance/operations practitioner familiar with equipment acceptance and contractor interfaces; and an offshore supply-chain/procurement practitioner familiar with urgent sourcing, transfers and approval routing. A commercial/contracts or finance specialist can separately challenge the revenue-state assumptions. No individual is presumed competent across all three areas or all jurisdictions.

Record only a nonidentifying reviewer code, general role, relevant experience, jurisdiction familiarity, conflicts/relationship to the project, and limits of expertise. Do not request employer names, confidential cases, customer contracts, proprietary procedures or personal financial information. Reviewers may decline a question. No recording is assumed; agree separately before recording or attributing comments.

## Suggested focused session

Allow 60–75 minutes per reviewer; this is a planning estimate, not measured completion time. A shorter review may select relevant dossiers and must record the coverage omitted.

| Time | Task | Record |
| --- | --- | --- |
| 5 minutes | Read this brief and common assumptions | Expertise limits and conflicts |
| 30–35 minutes | Read `case-dossiers.md`; challenge relevant cases before seeing the implementation reference | Acceptable alternatives, missing facts, material omissions |
| 10–15 minutes | Read `declared-model-reference.md` and compare with your initial response | Where model rules differ from domain judgment |
| 10–15 minutes | Complete `challenge-form.md` and classify findings with `adjudication.md` | Required changes, exclusions and unresolved disagreement |
| 5 minutes | State a bounded disposition | Suitable as labeled teaching case / revise / unsuitable for stated use |

Do not give the reviewer the whole folder, repository link or combined packet before the initial responses. Deliver material in two stages:

1. Supply this README, `case-dossiers.md` and only the review-context and initial-response sections of `challenge-form.md`. The facilitator supplies the pack version and source revision without opening the manifest for the reviewer. Ask the reviewer not to follow links to later material. Save the initial judgments for every selected dossier unchanged and record the time they were locked before proceeding.
2. After those judgments are locked, supply `declared-model-reference.md`, the full challenge form, `adjudication.md`, `case-inputs.json`, `source-notes.md`, `source-manifest.json` and `PREPARATION_CHECK.md`. The JSON snapshot contains interpreted notes as well as input facts, so it belongs in this second stage. Keep the blank review register with the facilitator.

Record the files actually shown, order, assistance, prior familiarity and any early access in the challenge form. If any reference, interpreted snapshot, answer explanation or app was seen before the initial judgments were locked, retain the responses but label the affected dossiers `reference-exposed`; do not describe those responses as before-reference judgments. If the extent of exposure is unknown, mark it `exposure-unknown`. Do not discard a critical review because exposure differed. Any additional dossier opened after the reference stage also has exposed initial judgments. This reduces anchoring; it does not make this a blinded experiment. The review does not measure reader learning and should not be mixed with the reader study.

Version 1.1 corrects the handout order before any sessions: version 1.0 proposed giving the whole folder at the outset. No responses were observed and no review has been run under either version.

## Files and use

- [Case dossiers](case-dossiers.md): six self-contained challenges, covering twelve existing teaching fixtures.
- [Declared model reference](declared-model-reference.md): the current rules and anticipated behavior to challenge after initial responses.
- [Challenge form](challenge-form.md): one copy per reviewer and dossier, plus overall disposition.
- [Adjudication rubric](adjudication.md): severity, decision authority, evidence and closeout process.
- [Blank review register](review-register.csv): header only; no invented findings or reviewer rows.
- [Source notes](source-notes.md): public context, synthetic assumptions and access boundaries.
- [Case inputs](case-inputs.json): exact seed-42 fixture snapshots for traceability; **human-review material only**.
- [Source manifest](source-manifest.json): source revision and hashes at preparation.
- [Preparation check](PREPARATION_CHECK.md): what the AI preparer checked and what remains unreviewed.

These are visible development cases, not independently authored held-out evaluation cases. This pack and its reference must not be fed to a future evaluated model or used to call that model's test set unseen. Domain feedback can inform new cases; a separate versioned evaluation dataset and adjudication record are still needed.

Send back only the completed forms and any explicitly shareable public references. Store personal/contact details separately from the analytical record. Before release, the owner must authorize any attributed quotations; otherwise use nonidentifying summaries with the reviewer's agreement. An unresolved serious challenge remains visible even when the publication deadline approaches.
