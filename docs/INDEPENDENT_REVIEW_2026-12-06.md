# Independent reproduction and product review — December 6, 2026

A second working session, on a different machine from the one that built the operating lab, reproduced the edition from clean source at `ee81b33`, worked through the product in a browser at two screen sizes, and then closed the findings listed below. This is an AI review by a session that did not write the reviewed code. It is not human, reader or domain validation.

## 1. Reproduction at `ee81b33`, before any change

Environment: Linux container, Node 22.23.5, npm 10.9.9, `@playwright/test` 1.65.2, Chromium 158 through the `chrome` channel, default sans-serif font Inter.

| Check | Command | Result |
| --- | --- | --- |
| Install from lockfile | `npm ci` | Passed |
| Types | `npm run typecheck` | Passed |
| Unit tests | `npm test` | 84 of 84 passed |
| Build | `npm run build` | Passed |
| Operating reproduction | `npm run operating:reproduce` | 30 episodes, 10 matched comparisons, every export replayed exactly |
| Same reproduction twice | byte comparison of the three output files | Identical; result digest `dc1374d737211d4ce81c97147ea50b472006eb4b66a1060d2e43e6a07ec00a12` |
| Procurement baseline | `npm run baseline` | 180 executions; digest `4273d546…520d` equals the one in `CLEAN_REPRODUCTION.md` |
| Hand-calculated table | compared with generated output and the screen | 84 / 72 / 69 h and $282,000 / $297,000 / $328,000; 318 h in the bottleneck condition; 84 / 102 / 99 h under heavy checking: all match |
| Browser regression | `npm run dev -- --port 4173`, then `npx playwright test --trace off` with the committed configuration | **27 passed, 3 failed** of 30 |

The full browser suite had not run before: Chrome aborted at startup on the authoring machine. The three failures were one defect (finding 4). They were a real layout weakness that the authoring machine's narrower system font hid; no test was edited to make them pass.

The cross-run check is new. Before it, "replays exactly" meant each run equalled its own replay inside one process.

## 2. Walkthrough

Every step in `OPERATING_LAB_WALKTHROUGH.md` was reproduced at 1440 × 1000 and 390 × 844 with a scripted browser: blocked purchase, approved purchase and its calculation, redesign, recurrence, investment, period close, matched comparison in three conditions, quiet period with a reserve component, qualification gap, decision brief, export, replay and rejection of an altered file. No uncaught JavaScript errors. Screen figures equal the walkthrough and the companion paper.

## 3. Findings and what was done

| # | Finding | Measured before | Status |
| --- | --- | --- | --- |
| 1 | Phone: after a blocked purchase the message was above the visible screen, so nothing appeared to happen | Message near 290 px; page scrolled to 676 px | **Fixed.** A message that answers a decision is shown inside the decision card at every size |
| 2 | Phone: explanation before action | Decision heading at 733 of 844 px; prediction box at 938 | **Fixed.** Heading at 495, prediction box ends at 776, both buttons end at 824. The dependency diagram is folded behind one tap and the choice is remembered. Desktop positions unchanged |
| 3 | Phone: comparison showed one design at a time; its caveat was below the table | Label column 42% of the table; caveat at 1362 px | **Fixed.** All three designs fit side by side with no sideways scrolling; label column 28%; caveat moved above the table at every size |
| 4 | Business-case page wider than a phone screen | 457 px on a 390 px screen | **Fixed** in `src/style.css` (`.input-grid` columns may shrink) |
| 5 | Keyboard focus returned to the top of the page after the prediction step | 15 Tab presses to reach the choices | **Fixed.** Focus moves to the first choice; 2 presses to reach the second |
| 6 | Two of three tabs named a panel that is not on the page | 2 of 3 | **Fixed.** Only the selected tab names a panel |
| 7 | Labels at the point of reading | "Service restored" without "simulated"; workspace evidence labels hidden on phones | **Fixed** for both. The design title "AI within existing work" was left for the owner (question 5) because the title is part of the exported record |
| 8 | Several names for the paper and the workspace at their crossings | 7 crossings, 5 names | **Fixed.** "Read the paper" and "Work through the episode" |
| 9 | No site icon; one 404 in the browser console per load | 1 request | Deferred. Cosmetic, and the owner may want a designed icon |
| 10 | Exposure is rounded per event, so the generated summary shows $720,999.99 where the screen shows $721,000 | 1 cent per event | Not changed. Engine behaviour; owner question 4 |

No engine, scenario, number or manuscript changed. `src/operating/index.ts` and `src/operating/types.ts` are byte-identical to `ee81b33`, and the reproduction digest above is unchanged after the fixes.

## 4. Verification after the fixes

| Check | Result |
| --- | --- |
| Types, build | Passed |
| Unit tests | 84 of 84 |
| Operating reproduction | Same digest as before the fixes |
| Browser regression | **40 of 40** (the 30 existing tests plus 5 new tests at two sizes) |
| New tests against the previous code | 9 of the 10 new runs fail, as they should; the desktop opening check already held |
| Protected files (both manuscripts, claims, company profile, `src/domain`, `src/evaluation`, `research/protocol`, `research/review-packs`, `private/PROJECT_GENESIS.md`) | SHA-256 unchanged |

## 5. Questions for the owner

1. The business-case page assumes 90% of day rate is paid during repair (`src/economics.ts`); the operating lab assumes 50%. Align them, or say on screen why they differ?
2. The companion paper's table says the existing arrangement includes "capable conventional rules". In the engine that is a separate choice (the shared queue). Reword the row, or leave it?
3. The opening condition is the one where the authored 8 / 4 / 1 hour preparation times make the redesign fastest. It is disclosed, and other conditions reverse it. Keep it as the first screen, or open on a condition where the designs tie?
4. Finding 10: correct the rounding in the engine now (figures move by cents and digests change), or after the release decision?
5. The second design is "AI within existing work" on screen and "Assistance within existing work" in the companion paper. Nothing in the engine runs AI. Which name is used in both places?

## 6. Not verified

Safari, Firefox and real phones; screen readers; screens narrower than 360 px (at 320 px the largest figures would wrap inside their cells); the PDF render; any live model behaviour; any human reader or domain judgment. Screenshots before and after (62 and 62) were delivered to the owner in the session and are not in the repository.
