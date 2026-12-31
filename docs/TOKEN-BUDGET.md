# Token and cost budget

How much Claude usage the project needs, what it would cost, and how to keep it low. ChatGPT and Codex are **not** included.

## 1. Result

| Whole project, PR 1 to 17 | Optimistic | **Expected** | Conservative |
|---|---|---|---|
| Input, not cached | 31 K | **48 K** | 89 K |
| Output, thinking included | 3.5 M | **5.1 M** | 9.2 M |
| Cache read | 173 M | **372 M** | 906 M |
| Cache write | 18 M | **34 M** | 77 M |
| Total usage | 195 M | **412 M** | 993 M |
| API-equivalent cost, all Opus 5.6 | $234 | **$433** | $965 |
| With Sonnet 5.6 for ordinary work | $204 | **$375** | $831 |
| Sessions | 17 | **25 to 30** | 40 to 50 |

**These are estimates with wide error.** Expect them to be wrong by a third in either direction until PR 1 has been measured.

"API-equivalent" is what the same use would cost at list price. With a subscription you pay the subscription, not this.

## 2. What we measured

Phase 0 is the only real data. Read from the session's own usage records, up to the start of the final document check:

| Phase 0 | Input | Output | Cache read | Cache write | API-equivalent |
|---|---|---|---|---|---|
| Main sessions | 182 | 422,621 | 21.7 M | 2.3 M | $31 |
| Research subagents | 88 | 113,612 | 5.5 M | 2.0 M | $13 |
| **Total** | 270 | 536,233 | 27.2 M | 4.3 M | **$44** |

- About $83 of cost for every million tokens written, everything included.
- Thinking is counted inside output and cannot be separated in the records.
- Most of the volume is text read again from the cache, at 5% of the normal input price.
- Phase 0 was research and writing. Coding has more, smaller steps. That is why the ratios below are assumptions, not measurements.

## 3. Assumptions

| | Optimistic | Expected | Conservative |
|---|---|---|---|
| Written tokens, all 17 pull requests before review fixes | 2.7 M | 3.8 M | 6.5 M |
| Fixes after FIRST and SECOND, of written tokens | 15% | 21% | 31% |
| Final regression | 3% | 4% | 6% |
| Cache reads for each written token | 50 | 75 | 100 |
| Cache writes for each written token | 4 | 6 | 8 |
| Review rounds | 1 | 1 | 2 |
| Extra review by a fresh subagent | 2 for each critical pull request, about 0.7 M tokens and $2 each | | |

Also assumed: one or two sessions for each pull request, a working context of 60,000 to 120,000 tokens, prompt caching on, and a repository of about 35,000 to 50,000 lines at the end. Written tokens per pull request range from 100,000 to 350,000 and cover thinking, code, tests, commands and explanations.

## 4. Usage by phase

Expected case, all on Opus 5.6:

| Phase | Input | Output | Cache read | Cache write | Total | API-equivalent | Sessions |
|---|---|---|---|---|---|---|---|
| 1 First release | 27 K | 2.9 M | 215 M | 20 M | 237 M | $250 | 13 to 16 |
| 2 All services | 8 K | 0.8 M | 62 M | 5.8 M | 68 M | $72 | 4 to 5 |
| 3 Reports, administration | 6 K | 0.6 M | 45 M | 4.1 M | 50 M | $52 | 3 to 4 |
| 4 Complete test system | 2 K | 0.2 M | 18 M | 1.4 M | 20 M | $20 | 2 |
| 5 Pilot readiness, software | 4 K | 0.5 M | 33 M | 3.1 M | 37 M | $39 | 3 |
| **Total** | 48 K | 5.1 M | 372 M | 34 M | 412 M | $433 | 25 to 30 |

Range by phase:

| Phase | Optimistic | Expected | Conservative |
|---|---|---|---|
| 1 First release | 113 M, $135 | 237 M, $250 | 572 M, $557 |
| 2 All services | 33 M, $40 | 68 M, $72 | 164 M, $160 |
| 3 Reports, administration | 23 M, $28 | 50 M, $52 | 120 M, $116 |
| 4 Complete test system | 8.9 M, $10 | 20 M, $20 | 48 M, $46 |
| 5 Pilot readiness, software | 18 M, $21 | 37 M, $39 | 89 M, $87 |
| **Total** | 195 M, $234 | 412 M, $433 | 993 M, $965 |

By milestone, expected case:

| Milestone | Input | Output | Cache read | Cache write | Total | API-equivalent |
|---|---|---|---|---|---|---|
| A First running app | 3 K | 260 K | 20 M | 1.6 M | 21 M | $22 |
| B First usable sandbox demonstration | 20 K | 2.2 M | 158 M | 15 M | 176 M | $186 |
| C Complete first customer and admin flow, polished | 2 K | 180 K | 14 M | 1.1 M | 15 M | $15 |
| D Wallet and accounting core | 3 K | 310 K | 23 M | 2.3 M | 25 M | $27 |
| E Conversion and withdrawal added | 4 K | 410 K | 30 M | 2.9 M | 33 M | $35 |
| F Crypto purchase and delivery | 3 K | 300 K | 22 M | 2.2 M | 24 M | $26 |
| G Reports and admin settings | 6 K | 610 K | 45 M | 4.1 M | 50 M | $52 |
| H Feature-complete test system | 4 K | 370 K | 28 M | 2.2 M | 30 M | $31 |
| I Pilot readiness, software part | 4 K | 460 K | 33 M | 3.1 M | 37 M | $39 |

Written tokens by activity, expected case:

| Activity | Output tokens | Share |
|---|---|---|
| Planning and short research | 340 K | 7% |
| Code | 1.3 M | 26% |
| Finding and reading code | 380 K | 8% |
| Tests | 840 K | 17% |
| Debugging | 530 K | 11% |
| Refactoring and self-review | 270 K | 5% |
| Documents | 150 K | 3% |
| Fixes after FIRST | 510 K | 10% |
| Fixes after SECOND | 270 K | 5% |
| Final regression | 150 K | 3% |
| Review subagents | 320 K | 6% |
| **Total** | 5.1 M | 100% |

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

Using Sonnet for the ordinary pull requests brings the expected $433 to about **$375**.

## 6. Subscription or API

| Plan | Price a month | Included use |
|---|---|---|
| Pro | $20 | Base |
| Max | $100 | 5 times Pro, with 5-hour and weekly limits |
| Ultra | $200 | 10 times Pro a week |
| API | By use | No plan limit |

Sources: [plans](https://claude.com/pricing), [limits](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work), [extra use](https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans.md).

**Can it fit a subscription? Probably yes with Max, but we cannot prove it.** Anthropic does not publish the limits in tokens. Expected use is about $19 of API-equivalent on each day of the first release. Anthropic reports an [average of about $13 per developer and active day](https://code.claude.com/docs/en/costs), with 90% below $30, so our plan is a normal to heavy load, not an extreme one. Pro is likely to stop the work often.

**What we need from you (D-25):** the plan name, and the weekly bar from `/usage` before and after PR 1. From that we can calculate how many pull requests fit in a week.

**Where limits will hurt:** Days 3 to 8, when several critical parts and their fixes overlap. Limits are shared with normal chats on claude.ai. If a limit is reached, work waits for the reset, or continues at API prices if you allow it.

**Suggested spending limit:** stop and ask at **$200** of API-equivalent before PR 5 is merged (expected: about $151 for PR 1 to 5), or **$600** for the whole project.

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
