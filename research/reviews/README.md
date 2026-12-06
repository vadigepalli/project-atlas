# Independent research review protocol

Completed December 6, 2026. These are eight distinct AI-agent investigations, not eight simulated voices written by one synthesizer. Their reports are retained as delivered. The [synthesis](../thesis-validation.md) makes its own recommendations and preserves dissent.

## Inputs and process

All reviewers were asked to read the complete December 4 `PROJECT_CONTEXT.md` and accompanying `CLAUDE.md` handoff, plus the actual repository's README, CLAUDE, ROADMAP, DECISIONS and approved company profile at baseline `9465d8d`. The handoff was supplied outside the repository; its hash and baseline file hashes are in the [input manifest](../review-input-manifest.json). The baseline contained no application or experiment.

Each role received a distinct challenge, instructions to research credible primary sources, distinguish findings from hypotheses, identify overlaps and risks, and give an independent go/conditional-go/no-go judgment. Each was explicitly instructed not to read other reviewers' reports. All eight completed reading the original baseline before shared project instructions were edited. Each reviewer was assigned to write only its own report; the root agent reconciled repository documents and wrote the synthesis afterwards.

The concurrency limit allowed three reviewers at a time alongside the root agent. Roles 1–3 ran first, 4–6 next, 7–8 last. The first six inherited parent task context; the last two used isolated briefs. Reviewers reported that they had not consulted other reports. This is procedural separation, **not blinded human peer review**. Shared model priors, inherited task progress, common sources and correlated errors limit independence. No inference about expert consensus or probability of correctness follows from the number of conditional-go recommendations.

The owner clarified increased availability after the first three completed. Their references to the old ten-hours/week assumption accurately describe the reviewed baseline, not the current constraint. Later reviews and the synthesis incorporate increased but unspecified capacity.

## Reports

| Role / agent | Report | Recommendation |
| --- | --- | --- |
| Organizational theory / `org_theory_review` | [01](01-organizational-theory.md) | Conditional go for bounded protocol/synthesis |
| Enterprise AI strategy / `enterprise_strategy_review` | [02](02-enterprise-ai-strategy.md) | Conditional go for a practitioner guide and laboratory |
| Competitive research / `competitive_review` | [03](03-competitive-prior-art.md) | Conditional go for a bounded reproducible case |
| Experimental science / `experimental_science_review` | [04](04-experimental-methodology.md) | Conditional go for a narrow synthetic pilot |
| Offshore industry / `offshore_industry_review` | [05](05-offshore-industry.md) | Conditional go with domain/economic corrections |
| Software architecture / `software_architecture_review` | [06](06-software-architecture.md) | Conditional go for a narrow preview |
| Skeptical editor / `skeptical_editor_review` | [07](07-skeptical-editor.md) | Conditional go for a focused teaching edition |
| Devil's advocate / `devils_advocate_review` | [08](08-devils-advocate.md) | **No-go for the current combined December 18 scope** |

Conditional recommendations apply to different reduced scopes and are not an endorsement of the original full plan. All source claims carry the access/validation limits in their respective reports. Recent arXiv records establish preprint existence, not peer-reviewed truth. Vendor documentation establishes announced positioning/capabilities, not audited effectiveness. No cited experiment was replicated during this review.

## Synthesis quality control

The root read all eight reports, checked selected high-impact primary sources, and distinguished shared observations from unresolved judgments. A separate follow-up asked the devil's-advocate agent to check whether the completed synthesis represented its dissent fairly. That follow-up occurs after independent report completion; it is not an additional independent reviewer or a revision of report 08.

That check confirmed the no-go verdict was retained and identified three stricter dissenting conditions: a distinct unanswered question, independent case adjudication, and demonstrated incremental value of interaction. The synthesis explicitly records where its educational-preview recommendation falls short of those conditions. The dissent has not been withdrawn.

The review did not build the application, run model experiments, contact external readers, certify offshore safety or authorize release. No private hidden reasoning or unrelated personal financial information is included. The owner-review gate remains closed until the owner reviews conclusions and directs the next scope.
