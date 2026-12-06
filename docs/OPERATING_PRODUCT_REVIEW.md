# Operating product review — December 6, 2026

**Verdict: ready for the owner's design review, with mobile refinements still warranted.** The new workbench is a material improvement in information hierarchy and product character. It makes an operating decision, its dependencies and its consequences the main experience. Whether it meets the owner's aesthetic standard remains a human judgment; this review is not user validation.

## Scope and evidence

Independent agent review of the current implementation against `PRODUCT_DESIGN_DIRECTION.md` and `OPERATING_LAB_WALKTHROUGH.md`. Inspected rendered Chrome screens at 1440 × 1000 and 390 × 844, ran focused browser probes, and read the view/interaction implementation. The probes used isolated browser state at the local preview; nothing was published. Screenshot artifacts are in ignored `artifacts/product-review/` and are local review evidence, not committed publication assets.

The review checked the opening, progression, matched comparison, brief retention, keyboard tab switching, reserve-stock consequence, unresolved escalation, and quiet checkpoint. It sampled the enterprise and field-guide routes for visual coherence and overflow. It did not independently certify every old route, screen-reader behavior, contrast compliance, browser compatibility, or the complete numerical engine. Full regression results belong to the separate implementation verification.

## What is stronger

- **The entry point is a workspace.** Asset, operating arrangement, current stage and next decision take precedence over promotional copy. The thin stage sequence, dependency diagram and ledger establish a distinct visual grammar. The typography and restrained olive/brick palette carry through the sampled older routes.
- **The three tabs express three different jobs.** Work through the episode, compare matched alternatives, and write a decision brief. Keeping them separate removes the former long stack of unrelated sections. Brief text survived switching away and back during the browser probe.
- **The ledger distinguishes business meanings.** Available cash, cumulative unavailable time, conditional revenue exposure and assumed human effort are separate. The comparison uses aligned rows rather than large scorecards. It declares no universal winner. “Modeled outflows” correctly avoids suggesting actual financial evidence.
- **The reader has an accountable next step.** Prediction recording or explicit skipping precedes the decision; authority and component evidence remain visible. The brief asks for an owner, changed work and a defensible comparison. The application does more than decorate the manuscript.

## Findings corrected and rechecked

| Finding during review | Current result |
| --- | --- |
| Initial setup pushed the decision too far down the page. | Setup now starts collapsed with a visible change control. The next-decision heading moved from y=784 to y=606 on desktop and from y=887 to y=719 on mobile. At 1440 × 1000, prediction and both continue controls are visible on the opening screen. |
| Mobile comparison lacked a scrolling cue and stable row context. | It now displays a horizontal-scroll hint; metric cells are sticky. A 100px horizontal scroll retained row labels. The table scrolls within its container rather than widening the page. |
| A stock-based restoration could appear to be awaiting a purchasing choice. | After expedited restoration → reserve component → use spare, the diagram shows recorded component readiness of 10 h and restoration of 16 h. It reads structured receipt fields rather than parsing prose. |
| Quiet checkpoints could imply an executed repair path. | After selecting the quiet condition and reaching recurrence, the diagram states that no failure occurred, no delivery/repair path executed, and 0 h. |
| Escalation could look like an unfinished UI selection. | After escalating the first decision, the diagram explicitly shows “Not established,” “No qualified commitment” and “Unresolved.” It does not manufacture a completed restoration. |

ArrowRight from the episode tab selected and focused the comparison tab at both tested sizes. The tested workbench, enterprise and field-guide screens had no page-level horizontal overflow at either size. These checks establish bounded behavior, not general accessibility conformance.

## Remaining design work

1. **Mobile still prioritizes explanation above action.** On the 390 × 844 opening screen, the first decision title starts at y=719; prediction and choice controls require scrolling. The diagram is useful, but its compact secondary labels and repeated shell metadata consume scarce space. For the next refinement, test a mobile arrangement that places the decision heading and current facts before a compact dependency disclosure. Preserve the dependency explanation; do not simply shrink it further. This is a design judgment, not a functional failure.
2. **The mobile comparison gives too little width to the design being compared.** Sticky row labels now work, but occupy roughly half the available table viewport. At a mid-scroll position, partial neighboring headings appear behind the fixed label column and only one complete outcome column is comfortable to read. Narrow the mobile metric column and consider snapping to whole design columns. Recheck that long labels and cost notes still wrap cleanly. The current table is usable, but it is not yet the most deliberate mobile comparison experience.
3. **The relationship between the paper and workspace needs one consistent explanation.** “The field guide,” “Read the working paper,” and “Open the executable paper” lead between two distinct experiences. The sampled routes share a visual system, but the naming asks a first-time reader to infer what each contains. The root agent subsequently clarified the older navigation entries to “Design principles” and “Research & evidence”; this addresses overlap with the operating-design workspace, while the paper/episode crossing remains a separate wording refinement. Use a short consistent formulation such as “Read the paper / Work through the episode” at these crossings. Preserve the manuscript and the executable argument as distinct, related artifacts.

None of these findings justifies returning to the previous card-and-form stack. They are targeted refinements to the current direction.

## Review evidence and next gate

Useful local screenshots:

- `desktop-opening-final.png` and `mobile-opening-final.png`: current hierarchy and first-action placement.
- `mobile-comparison-final.png`: comparison after a 100px horizontal scroll.
- `desktop-spare-final.png`, `desktop-quiet-final.png`, and `desktop-escalated-final.png`: special-case consequence displays.
- `desktop-enterprise.png` and `mobile-playbook.png`: sampled cross-route visual continuity.

Before treating the design as accepted, have the owner work through one decision and one adverse comparison at their normal device size. Observe whether they can explain what changed, distinguish cash from exposure, and find the next action without assistance. That review has not happened here. The current build also does not establish offshore validity, measured AI benefits, or demonstrated learning/transfer; its truthful evidence labels must survive later aesthetic refinements.

## Addendum — status of the remaining items, December 6

A later session measured and closed the three items above. Details and the before/after figures are in `INDEPENDENT_REVIEW_2026-12-06.md`.

1. **Mobile explanation above action: closed.** The dependency diagram is folded behind one tap on screens up to 600 px wide. At 390 × 844 the decision heading starts at y=495 (was 733 on the reviewing machine) and the prediction buttons end at y=824. The diagram's content is unchanged; desktop positions are unchanged.
2. **Mobile comparison width: closed, by a different route than suggested.** Instead of snapping between columns, all three designs fit side by side without sideways scrolling; the label column takes 28% of the table. The caveat now sits above the table.
3. **Paper and workspace naming: closed.** Crossings read "Read the paper" and "Work through the episode". Main navigation labels were not changed.

The same review found one item not listed above: on a phone, the message for a blocked purchase was off screen. It is closed too. The owner's own walkthrough, recommended in the paragraph above, has still not happened.
