# Phase 0, revision 3

| | |
|---|---|
| Author | Claude Code |
| Date | 2026-12-31 |
| Based on commit | `eccea98e7416448020fb3daba70fffa116ac305f` |
| Input | Product Owner's final consolidated requirements of 2026-12-31, then the operational refinements ([section 8](#8-operational-refinements)) |
| Later | [Response to the FIRST review](PHASE-0-FIRST-REVIEW-RESPONSE.md), included in the numbers below. **The [final refinements](PHASE-0-FINAL-REFINEMENTS.md) of 2027-01-01 replace the estimates, the number of pull requests and the open decisions on this page** |
| Pull request | [enazari7/exchange_platform#1](https://github.com/enazari7/exchange_platform/pull/1) |

## 1. Verdict

**The baseline is ready for the FIRST review.** Building can start after D-16 and D-18 are answered. The project is now an online exchange office, not a trading platform. Everything was planned again from that model.

## 2. Your fourteen questions

**1. How much simpler is it, and what remains hard?**
17 pull requests instead of 32. No matching engine, no custody, no chain work, no bank connections. The hard parts that remain: the ledger, crediting exactly once, payments that do not match, price levels that customers cannot use against us, payouts with an unknown result, and personal documents.

**2. Which ready-made parts save the most?**
Keycloak for sign-in, and shadcn-admin-kit for about 25 admin lists and forms. After them pg-boss, next-intl, grammY and ExcelJS. No ready-made exchange or accounting product fits. [Matrix](../PLATFORM-EVALUATION.md#1-build-or-reuse-by-module)

**3. Earliest realistic working release?**
A useful sandbox shown on Day 10 and merged on **Day 11**. The finished first release on **Day 13**. Day 5 if every review comes back within hours. Day 37 if reviews are slow and need two rounds.

**4. What exists within ten days?**
Registration, manual KYC, bank accounts, wallets on the real ledger with test money, price levels, and a purchase from request to one single credit, with Telegram alerts, in three languages and both themes. [List](../DELIVERY-PLAN.md#3-the-first-ten-days)

**5. How long for the complete workflow?**
All five customer services on **Day 16**. Feature-complete test system on **Day 19**, between 8 and 53.

**6. How long is each phase, with both reviews?**
Expected finish: phase 1 Day 13, phase 2 Day 16, phase 3 Day 18, phase 4 Day 19, phase 5 Day 21. [Table](../DELIVERY-PLAN.md#per-phase-expected-case)

**7. How many pull requests are needed?**
17. Ten are critical and stay alone.

**8. How many tokens?**
About 412 million in total, of which 5.1 million are written. Most of the rest is cached text read again. [By phase](../TOKEN-BUDGET.md#4-usage-by-phase)

**9. What would that cost at API prices?**
About **$433**, between $234 and $965. About $375 if Sonnet does the ordinary work.

**10. Does it fit a Claude subscription?**
Probably with Max. It cannot be proven, because the limits are not published in tokens. We need the plan name and the weekly usage bar before and after PR 1.

**11. What must be paid monthly?**
$0 to $2 while building. $0 to about $75 for a small live operation, plus $0.20 to $0.33 for each new customer who is screened or checked automatically. Licence, legal and outside tests are separate and have no number yet.

**12. Which decisions are needed first?**
D-16 baseline and D-18 server and daily contact. D-20, D-21 and D-23 are decided. [Register](../DECISIONS.md#3-needed-before-implementation-starts)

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
| One administrator is enough | D-23, decided | Works for a sandbox. A mistake or fraud is found afterwards, not prevented | Second approval for large payouts, company accounts and corrections before the pilot. Ask counsel and bank |

## 4. What changed since revision 2

| Before | Now | Why |
|---|---|---|
| No balances until phase 3 | Ledger and wallets in the first release | Every flow needs them |
| One price for everyone | Price levels, special prices, private rates | Required in v1 |
| Crypto purchase first | Currency purchase first | It is the core business |
| Admin screens written by hand | shadcn-admin-kit | The new scope has many more lists and forms |
| Any fallback source | Only the same market | Istanbul and Tehran prices differ |
| 60-second price for bank payments | Configurable validity, locked at acceptance (D-21) | Owner decision |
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

New files: `COMMISSIONS.md`, `WORKFLOWS.md`, `REPORTING.md`, `TOKEN-BUDGET.md`, this report and fifteen screens. Unchanged: `AGENTS.md`, `CLAUDE.md`, `REVIEW.md`, `CLAUDE-REVIEW-BRIEF.md`.

## 8. Operational refinements

Added after commit `984bb025f9e0222ae1f601823e44ecd4a9f469cb`. The architecture and the 17 pull requests stay.

| Subject | Result | Where |
|---|---|---|
| Repository, D-20 | Public now, private before the first real customer | [Gates](../COMPLIANCE.md#4-gates) |
| Approval, D-23 | One authorised person. Claims, fresh sign-in, one payout. Second approval built in, switched off | [Rules](../WORKFLOWS.md#8-who-may-do-what), [remaining risks](../SECURITY.md#9-one-person-operation) |
| Price validity, D-21 | Set by administrators. Locked at acceptance. A new price needs the customer's agreement | [Rules](../WORKFLOWS.md#3-price-validity) |
| Commission | Threshold rules, one rule at a time, free at the threshold | [COMMISSIONS](../COMMISSIONS.md) |
| Rate refresh | Market calendar, 15 and 60 minutes, four separate clocks | [Schedules](../RATES-AND-TELEGRAM.md#refresh-schedules) |
| Email | Keycloak links, Resend by SMTP, three languages | [Email](../SECURITY.md#8-email-verification-and-recovery) |
| Support button | Own small component, safe links only | [Button](../UI-UX.md#9-support-and-social-button) |
| Reports | Margin, commission, free transactions, exemptions and bank costs apart | [Reports](../REPORTING.md#2-reports) |
| Time and cost of the refinements alone | About 4.5 hours, 27 million tokens and $27 more. First release two days later, complete test system one day later | [Plan](../DELIVERY-PLAN.md#1-summary-expected-case) |

**What the reviewers should know**

1. **Keycloak's own registration page reveals registered addresses.** We use a neutral page and Keycloak's combined link, which works once. Read in the source of version 26.8.4, not yet run.
2. **Resend refuses emails above 100 a day** and gives no approval in advance for our kind of business. A spare provider is prepared.
3. **Just below a threshold a customer pays more for less.** The calculator says so.
4. **The sample purchase of 1,000 USD is now free of commission**, so its total changed from 43,870 to 43,770 TRY in all documents and screens.
5. **Slower refresh means more price risk** between two updates. Margins must cover it.
