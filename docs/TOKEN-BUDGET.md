# Token and cost budget

How much Claude usage the project needs, what it would cost, and how to keep it low. ChatGPT and Codex are **not** included.

## 1. Result

| Whole project, PR 1 to 17 with 3b, 6b, 7b, 10b, 13b | Optimistic | **Expected** | Conservative |
|---|---|---|---|
| Input, not cached | 43 K | **65 K** | 122 K |
| Output, thinking included | 4.8 M | **7.0 M** | 13 M |
| Cache read | 239 M | **513 M** | 1247 M |
| Cache write | 26 M | **48 M** | 107 M |
| Total usage | 270 M | **568 M** | 1366 M |
| API-equivalent cost, all Opus 5.6 | $325 | **$599** | $1330 |
| With Sonnet 5.6 for ordinary work | $291 | **$531** | $1172 |
| Sessions | 22 | **32 to 40** | 55 to 70 |

**These are estimates with wide error.** Expect them to be wrong by a third in either direction until PR 1 has been measured.

"API-equivalent" is what the same use would cost at list price. With a subscription you pay the subscription, not this.

## 2. What we measured

Phase 0 is the only real data. Read from the session's own usage records, up to the start of the final document check:

| Phase 0 | Input | Output | Cache read | Cache write | API-equivalent |
|---|---|---|---|---|---|
| Main sessions | 213 | 496,526 | 25.9 M | 2.8 M | $38 |
| Research subagents | 88 | 113,612 | 5.5 M | 2.0 M | $13 |
| **Total** | 301 | 610,138 | 31.5 M | 4.9 M | **$51** |

- About $84 of cost for every million tokens written, everything included.
- Thinking is counted inside output and cannot be separated in the records.
- Most of the volume is text read again from the cache, at 5% of the normal input price.
- Phase 0 was research and writing. Coding has more, smaller steps. That is why the ratios below are assumptions, not measurements.

## 3. Assumptions

| | Optimistic | Expected | Conservative |
|---|---|---|---|
| Written tokens, all 22 pull requests before review fixes | 3.7 M | 5.2 M | 8.9 M |
| Fixes after FIRST and SECOND, of written tokens | 15% | 21% | 32% |
| Final regression | 3% | 4% | 6% |
| Cache reads for each written token | 50 | 75 | 100 |
| Cache writes for each written token | 4 | 6 | 8 |
| Review rounds | 1 | 1 | 2 |
| Extra review by a fresh subagent | 2 for each critical pull request, about 0.7 M tokens and $2 each | | |

Also assumed: one or two sessions for each pull request, a working context of 60,000 to 120,000 tokens, prompt caching on, and a repository of about 45,000 to 65,000 lines at the end. Written tokens per pull request range from 110,000 to 405,000 and cover thinking, code, tests, commands and explanations.

## 4. Usage by phase

Expected case, all on Opus 5.6:

| Phase | Input | Output | Cache read | Cache write | Total | API-equivalent | Sessions |
|---|---|---|---|---|---|---|---|
| 1 First release | 38 K | 4.1 M | 302 M | 28 M | 334 M | $353 | 17 to 21 |
| 2 All services, treasury | 11 K | 1.2 M | 91 M | 8.6 M | 100 M | $107 | 6 to 7 |
| 3 Reports, results, administration | 8 K | 0.9 M | 64 M | 6.0 M | 71 M | $75 | 4 to 6 |
| 4 Complete test system | 3 K | 0.3 M | 21 M | 1.7 M | 23 M | $24 | 2 to 3 |
| 5 Pilot readiness, software | 4 K | 0.5 M | 35 M | 3.3 M | 39 M | $41 | 3 |
| **Total** | 65 K | 7.0 M | 513 M | 48 M | 568 M | $599 | 32 to 40 |

Range by phase:

| Phase | Optimistic | Expected | Conservative |
|---|---|---|---|
| 1 First release | 159 M, $192 | 334 M, $353 | 804 M, $784 |
| 2 All services, treasury | 48 M, $58 | 100 M, $107 | 241 M, $235 |
| 3 Reports, results, administration | 34 M, $41 | 71 M, $75 | 169 M, $165 |
| 4 Complete test system | 11 M, $12 | 23 M, $24 | 57 M, $55 |
| 5 Pilot readiness, software | 19 M, $22 | 39 M, $41 | 94 M, $91 |
| **Total** | 270 M, $325 | 568 M, $599 | 1366 M, $1330 |

By milestone, expected case:

| Milestone | Input | Output | Cache read | Cache write | Total | API-equivalent |
|---|---|---|---|---|---|---|
| A First running app | 3 K | 260 K | 20 M | 1.6 M | 21 M | $22 |
| B Registration to credited wallet | 23 K | 2.4 M | 177 M | 16 M | 196 M | $207 |
| C Complete first release | 10 K | 1.1 M | 80 M | 7.8 M | 89 M | $95 |
| D Wallet and accounting core | 3 K | 340 K | 25 M | 2.4 M | 28 M | $30 |
| E Conversion and withdrawal | 4 K | 430 K | 31 M | 2.9 M | 34 M | $37 |
| F Crypto purchase and delivery | 3 K | 310 K | 22 M | 2.2 M | 25 M | $27 |
| G Treasury | 3 K | 340 K | 24 M | 2.4 M | 27 M | $29 |
| H Reports, results, admin settings | 8 K | 870 K | 64 M | 6.0 M | 71 M | $75 |
| I Feature-complete test system | 5 K | 460 K | 34 M | 2.7 M | 38 M | $38 |
| J Pilot readiness, software part | 4 K | 480 K | 35 M | 3.3 M | 39 M | $41 |

Written tokens by activity, expected case:

| Activity | Output tokens | Share |
|---|---|---|
| Planning and short research | 470 K | 7% |
| Code | 1.8 M | 25% |
| Finding and reading code | 520 K | 7% |
| Tests | 1.1 M | 16% |
| Debugging | 730 K | 10% |
| Refactoring and self-review | 370 K | 5% |
| Documents | 210 K | 3% |
| Fixes after FIRST | 710 K | 10% |
| Fixes after SECOND | 380 K | 5% |
| Final regression | 210 K | 3% |
| Review subagents | 480 K | 7% |
| **Total** | 7.0 M | 100% |

The split is a planning assumption. Nothing is counted twice: subagents are their own line, and the fixes are not part of the build lines.

## 5. Prices used

[Official Claude prices](https://platform.claude.com/docs/en/about-claude/pricing), read 2026-12-31, in dollars for each million tokens:

| Model | Input | Output | Cache write, 1 hour | Cache write, 5 minutes | Cache read |
|---|---|---|---|---|---|
| Fable 5.2 | 8.00 | 40.00 | 16.00 | 10.00 | 0.20 |
| **Opus 5.6** | 4.00 | 20.00 | 8.00 | 5.00 | 0.20 |
| Sonnet 5.6 | 2.00 | 10.00 | 4.00 | 2.50 | 0.10 |
| Haiku 5.5, prompts up to 100,000 tokens | 0.10 | 0.50 | 0.20 | 0.125 | 0.01 |

Main work is counted with 1-hour cache writes and subagents with 5-minute ones, as in our records.

### Which model for what

| Work | Model | Reason |
|---|---|---|
| Architecture, ledger, settlement, prices, permissions | Opus 5.6 | One missed fault costs more than the whole budget |
| A fault that two attempts did not solve | Fable 5.2, for that session | Rare |
| Admin forms, pages, texts, reports, ordinary tests, documents | Sonnet 5.6 | About half the price, and tests catch mistakes |
| Fixes after a review | The model that built it, same context rules | |
| Translation checks, renaming, sorting log output | Haiku 5.5 | Very cheap |

Using Sonnet for the ordinary pull requests brings the expected $599 to about **$531**.

## 6. Subscription or API

| Plan | Price a month | Included use |
|---|---|---|
| Pro | $20 | Base |
| Max | $100 | 5 times Pro, with 5-hour and weekly limits |
| Ultra | $200 | 10 times Pro a week |
| API | By use | No plan limit |

Sources: [plans](https://claude.com/pricing), [limits](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work), [extra use](https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans.md).

**Can it fit a subscription? Probably yes with Max, but we cannot prove it.** Anthropic does not publish the limits in tokens. Expected use is about $20 of API-equivalent on each day of the first release. Anthropic reports an [average of about $13 per developer and active day](https://code.claude.com/docs/en/costs), with 90% below $30, so our plan is a normal to heavy load, not an extreme one. Pro is likely to stop the work often.

**What we need from you (D-25):** the plan name, and the weekly bar from `/usage` before and after PR 1. From that we can calculate how many pull requests fit in a week.

**Where limits will hurt:** Days 3 to 8, when several critical parts and their fixes overlap. Limits are shared with normal chats on claude.ai. If a limit is reached, work waits for the reset, and does not continue at API prices.

**No spending is authorised.** No API budget, paid service or plan upgrade has been approved. The amounts on this page are estimates for comparison. If work cannot continue inside the existing plan, we stop and ask.

## 7. Using less

| Rule | Effect |
|---|---|
| One pull request, one session. Start fresh after merge, with a half-page handover note | Largest saving. Every step pays again for everything in the context |
| Short `CLAUDE.md`: commands, layout, money rules, where to look. Details in module files read only when needed | Smaller start |
| Read parts of files, search first, keep command output short | Fewer cache writes |
| Run the affected tests while building, the full set before review | Less output to read |
| Do not change model or tools in the middle of a session | Keeps the cache |
| Subagents only for independent reviews and wide searches | Each costs about $2 |
| Give FIRST and SECOND findings as one list, not one by one | Fewer rounds |
| Decisions in the register, so nothing is discussed twice | |

**After PR 1** we compare measured output, cache use, fixes and hours with this page, and correct the plan. Proposed additions to `CLAUDE.md` are part of PR 1 and need your approval.
