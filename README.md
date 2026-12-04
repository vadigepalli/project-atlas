# Project Atlas

Atlas Industries is a **fictional** offshore drilling contractor (not a real company): 12 rigs, about 3,200 people, about $1.3B revenue. It exists so that applied enterprise AI questions can be tested against one coherent company instead of disconnected demos.

The working question: **what makes one enterprise structurally better than another at turning AI into economic value?**

## How it works

- Atlas runs without any AI. Business events (an equipment failure, a late supplier) produce work orders, purchase requests, approvals and costs through plain deterministic rules.
- Each experiment adds an AI capability to that baseline and measures the difference.
- Each week produces one question, one build, one number and one takeaway.

## Layout

| Path | What it holds |
| --- | --- |
| `company/` | The Atlas company profile: functions, processes, P&L, leadership |
| `ROADMAP.md` | Current plan and what each week delivers |
| `DECISIONS.md` | Decisions made, with the reason |
| `CLAUDE.md` | Working rules for coding agents |
| `private/` | Project history and reference research. Never part of a public release. |

Code, data and experiments get their own folders as the first slice is built.
