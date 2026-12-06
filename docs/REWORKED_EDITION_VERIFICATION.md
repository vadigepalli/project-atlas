# The Enterprise, Reworked — verification

December 6, 2026. Local author-review edition on `codex/atlas-enterprise-build`, based on `abcb596612bc1b3317021af66188e640d7d8f4ca`. No push, merge, deployment, invitations, public profile edits or paid model runs.

## Observed checks

| Check | Result |
| --- | --- |
| Production build and TypeScript | `npm run build` passed after final manuscript edits |
| Content checks | `node --import tsx --test tests/content.test.ts`: 4 passed |
| Targeted browser checks | `npx playwright test tests/browser/atlas.spec.ts -g 'playbook chapters'`: 2 passed, desktop and mobile; selected title, chapter content, Markdown download, print view and decision-note download |
| Final source citations | All 36 distinct baseline manuscript external URLs retained; book attribution added |
| Reader pack | Version 2; all 16 file hashes match; all four excerpts verified verbatim against final manuscript; zero sessions |
| Domain pack | All 9 packaged file hashes match; case inputs unchanged; historical source manifest retained |
| Study design | All 16 design asset hashes match; no new runs or integration claimed |
| Response records | Four review CSVs contain headers only |
| Protected source | Approved company profile and private archive hashes unchanged |
| Diff formatting | `git diff --check` passed |
| PDF/HTML | 49-page PDF, 15,724 whitespace-count source words; manifest matches final manuscript |
| Layout | All six contact sheets inspected across the final editorial pass; revised methods and purchase-continuation pages inspected individually after pagination fixes; final PDF has no pages below 80 extracted words |

The browser checks preceded the final removal of two redundant closing sentences; there was no subsequent browser behavior change. The build and content checks were rerun after those edits. Full historical unit/browser suites were not rerun for this editorial change; their earlier totals are not new results.

Final manuscript SHA-256: `2f37102e28e940dd5ec5c374a92a3d0c0a74a4177d6e179a65bffddaa0ff3679`.

Protected profile SHA-256: `6c244a563812f0080e3dcec260a6a92d65a97606614dc07c6df318dc1942f54c`.

Protected archive SHA-256: `95b9ccff459661b60f34f3adee8a4a800bca6d0e1a78f7cb4f64a583551b367e`. Hash checking does not authorize distributing its contents.

The domain source manifest's historical `AGENTS.md` checksum differs from today's instructions because title and authorized public-bio amendments were added. Its other source hashes and all nine pack-file hashes still match. This is an explicit instruction-provenance change, not a silent claim that the old source revision is current. Domain case evidence and tasks were not changed.

## Book/source boundaries

Three reading agents collectively covered Chapters 1–25 and 26 substantive figures; the coordinating agent read front/back matter and integrated findings. The published EPUB and author-bio document support the current coauthor/bio wording. The book's underlying sources and illustrative projections were not comprehensively validated. [Reading coverage and reviewer findings](../research/reworked-review/README.md).

Raw EPUB, author-bio DOCX, book extracts and figure images remain in local source/ignored reading storage. They are excluded from the review package and Git changes. Only original review notes, source locators, authorized bio paraphrase and brief manuscript connections travel. No private employer records or unrelated financial data were added.

The HTML/PDF marks local references as “companion source”; use the included manuscript Markdown and matching directory structure to follow them. The package includes assessor keys and unblinded materials: it is for the owner, not a whole packet to send participants. Reader/domain packs must be delivered in their prescribed stages after authorization.

## Limits and next gates

These checks establish document consistency and the tested local interfaces. They do not establish domain fidelity, model efficacy, real ROI, human learning, reader recall or reputation. Subtitle/voice approval, human and domain review, study integration/adjudication/freeze, provider/budget decisions, genuine model evidence, licenses, existing archive-exposure remediation and release approval remain outstanding. December 18 is the release-decision target, not automatic permission to publish.
