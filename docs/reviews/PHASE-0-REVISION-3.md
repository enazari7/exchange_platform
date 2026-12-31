# Phase 0, revision 3

| | |
|---|---|
| Author | Claude Code |
| Date | 2026-12-31 |
| Based on commit | `eccea98e7416448020fb3daba70fffa116ac305f` |
| Input | Product Owner's final consolidated requirements of 2026-12-31 |
| Pull request | [enazari7/exchange_platform#1](https://github.com/enazari7/exchange_platform/pull/1) |

## 1. Verdict

**The baseline is ready for the FIRST review.** Building can start after D-16, D-18 and D-20 are answered. The project is now an online exchange office, not a trading platform. Everything was planned again from that model.

## 2. Your fourteen questions

**1. How much simpler is it, and what remains hard?**
17 pull requests instead of 32. No matching engine, no custody, no chain work, no bank connections. The hard parts that remain: the ledger, crediting exactly once, payments that do not match, price levels that customers cannot use against us, payouts with an unknown result, and personal documents.

**2. Which ready-made parts save the most?**
Keycloak for sign-in, and shadcn-admin-kit for about 25 admin lists and forms. After them pg-boss, next-intl, grammY and ExcelJS. No ready-made exchange or accounting product fits. [Matrix](../PLATFORM-EVALUATION.md#1-build-or-reuse-by-module)

**3. Earliest realistic working release?**
A useful sandbox on **Day 10**, the finished first release on **Day 11**. Day 5 if every review comes back within hours. Day 32 if reviews are slow and need two rounds.

**4. What exists within ten days?**
Registration, manual KYC, bank accounts, wallets on the real ledger with test money, price levels, and a purchase from request to one single credit, with Telegram alerts, in three languages and both themes. [List](../DELIVERY-PLAN.md#3-the-first-ten-days)

**5. How long for the complete workflow?**
All five customer services on **Day 14**. Feature-complete test system on **Day 17**, between 7 and 48.

**6. How long is each phase, with both reviews?**
Expected finish: phase 1 Day 11, phase 2 Day 14, phase 3 Day 16, phase 4 Day 17, phase 5 Day 19. [Table](../DELIVERY-PLAN.md#per-phase-expected-case)

**7. How many pull requests are needed?**
17. Ten are critical and stay alone.

**8. How many tokens?**
About 366 million in total, of which 4.5 million are written. Most of the rest is cached text read again. [By phase](../TOKEN-BUDGET.md#4-usage-by-phase)

**9. What would that cost at API prices?**
About **$390**, between $210 and $860. About $330 if Sonnet does the ordinary work.

**10. Does it fit a Claude subscription?**
Probably with Max. It cannot be proven, because the limits are not published in tokens. We need the plan name and the weekly usage bar before and after PR 1.

**11. What must be paid monthly?**
$0 to $2 while building. $0 to about $55 for a small live operation, plus $0.20 to $0.33 for each new customer who is screened or checked automatically. Licence, legal and outside tests are separate and have no number yet.

**12. Which decisions are needed first?**
D-16 baseline, D-18 server and daily contact, D-20 private repository. D-21 price policy and D-23 second person can start on the recommended values. [Register](../DECISIONS.md#2-needed-before-implementation-starts)

**13. What are the biggest blockers?**
For the software: waiting for reviews. For launch: licence, rules for holding customer money, and sanctions questions around rial and Iranian sources. For automatic market prices: no written permission yet from any preferred source.

**14. What is the fastest safe path?**
Build one complete path first, purchase to credited wallet, and add the other services to the same workflow. Two fixed review times a day. Start the legal work and the permission requests now, because they take longer than the software.

## 3. Where evidence differs from the requirements

| Topic | Asked | Found | Recommendation |
|---|---|---|---|
| istanbulexchange.com as first source | Use as primary | No API, no terms and no named owner found | Ask for permission. Staff enter its price meanwhile |
| alanchand.com | Second source | Good official API from 70 USDT a year. Republishing needs a separate agreement. Iranian market | Best technical fit. After counsel |
| tgju.org display page | Third source | A screen for shops. Its terms forbid use of prices without a written agreement | Ask only if the others fail |
| Rial wallets with crypto purchase | In v1 | In November 2026 the US sanctioned eight firms for a similar mix | Build with test data. Off in public until counsel agrees |
| Telegram approval | Later | Needs linked identities and one-time buttons | Same service from the start, own review later |
| Two people for everything | Earlier plan | Too slow for an exchange office | Second person above a limit (D-23) |

## 4. What changed since revision 2

| Before | Now | Why |
|---|---|---|
| No balances until phase 3 | Ledger and wallets in the first release | Every flow needs them |
| One price for everyone | Price levels, special prices, private rates | Required in v1 |
| Crypto purchase first | Currency purchase first | It is the core business |
| Admin screens written by hand | shadcn-admin-kit | The new scope has many more lists and forms |
| Any fallback source | Only the same market | Istanbul and Tehran prices differ |
| 60-second price for bank payments | Final when payment details are sent, 60 minutes | A bank transfer takes longer than a minute |
| Person-days | Active hours, waits and calendar days, apart | Reviews decide the calendar |

## 5. Where I could be wrong

- **The calendar depends on review speed, and none has been measured yet.** This is the weakest number in the plan.
- **Token estimates** rest on one measured research phase, not on coding.
- **The admin kit** is young. Its Persian layout is the first thing PR 2 tests. The fallback is ready.
- **Legal points** are published facts, not advice.
- The wording in Persian and Turkish needs a native speaker.

## 6. Checks made

Read directly: AlanChand API page, TGJU terms, the public pages of istanbulexchange.com and ISTEX, Treasury sb0686, Claude prices and plans, shadcn-admin-kit and Authentik documentation. Token use of Phase 0 was read from the session records. All schedule, token and cost tables come from one calculation, so the totals agree. All screens were rendered at three widths without sideways scrolling. Links, tables and diagrams were checked by script.

**Not done:** no application code, no live API call, no trial, no purchase, no test of the owner's server, no legal advice, no sanctions list search for every provider.

## 7. The 24 documents you asked for

| Topic | Where |
|---|---|
| 1 Requirements. 2 Workflows | [PRD](../PRD.md). [WORKFLOWS](../WORKFLOWS.md) |
| 3 Architecture. 4 Database and ledger | [ARCHITECTURE](../ARCHITECTURE.md). [DATABASE](../DATABASE.md), [API](../API.md) |
| 5 Platforms. 6 Build or reuse | [PLATFORM-EVALUATION](../PLATFORM-EVALUATION.md) |
| 7 Rate providers. 8 Rate engine. 9 Price levels. 12 Telegram | [RATE-SOURCES](../RATE-SOURCES.md). [RATES-AND-TELEGRAM](../RATES-AND-TELEGRAM.md) |
| 10 KYC. 11 Bank accounts | [KYC](../KYC.md). Company accounts: [ADMIN-CONFIGURATION](../ADMIN-CONFIGURATION.md) |
| 13 Reporting | [REPORTING](../REPORTING.md) |
| 14 Mockups | [design](../design/README.md), [UI-UX](../UI-UX.md) |
| 15 Phases. 24 Roadmap | [ROADMAP](../ROADMAP.md) |
| 16 Ten days. 17 Schedule. 20 Running costs. 22 Risks | [DELIVERY-PLAN](../DELIVERY-PLAN.md) |
| 18 Tokens. 19 API-equivalent cost | [TOKEN-BUDGET](../TOKEN-BUDGET.md) |
| 21 Security and testing | [SECURITY](../SECURITY.md), [TESTING](../TESTING.md), [COMPLIANCE](../COMPLIANCE.md) |
| 23 Decisions | [DECISIONS](../DECISIONS.md) |

New files: `WORKFLOWS.md`, `REPORTING.md`, `TOKEN-BUDGET.md`, this report and twelve screens. Unchanged: `AGENTS.md`, `CLAUDE.md`, `REVIEW.md`, `CLAUDE-REVIEW-BRIEF.md`.
