# Delivery plan

Recalculated from zero for the final requirements. These are planning estimates. Nothing has been built yet, so they are measured again after PR 1 and after the first release. Tokens and cost: [TOKEN-BUDGET.md](TOKEN-BUDGET.md).

## 1. Summary, expected case

| | Accelerated | **Expected** | Conservative |
|---|---|---|---|
| First running app (PR 1) | Day 1 | **Day 3** | Day 7 |
| First useful sandbox: registration to wallet (PR 8) | Day 5 | **Day 11** | Day 32 |
| Complete first release (PR 9) | Day 6 | **Day 13** | Day 35 |
| All customer services (PR 12) | Day 7 | **Day 15** | Day 42 |
| **Feature-complete test system** (PR 15) | Day 8 | **Day 18** | Day 51 |
| Software ready for a pilot (PR 17), without outside waiting | Day 9 | **Day 20** | Day 58 |
| Active Claude hours | 37 | **54** | 98 |
| Pull requests | 17 | **17** | 17 |
| Total token usage | 187 M | **393 M** | 945 M |
| API-equivalent cost | $220 | **$410** | $920 |
| Monthly infrastructure while building | $0 to $2 | **$0 to $2** | $0 to $2 |
| Earliest realistic pilot | Set by licence and bank, not by software | **Set by licence and bank, not by software** | Set by licence and bank, not by software |

A "day" is a calendar day on which someone can pass work between the reviewers. Days count from your approval.

**Suggested promise to others:** first release in 14 days, feature-complete test system in 25. That is the expected case with room for problems.

**Effect of the operational refinements** (commission, price validity, email, refresh schedules, support button, claims, more reports), expected case:

| | Before | Now | Change |
|---|---|---|---|
| First useful sandbox, merged (PR 8) | Day 10 | **Day 11** | +1 day |
| First release (PR 9) | Day 11 | **Day 13** | +2 days |
| Feature-complete test system (PR 15) | Day 17 | **Day 18** | +1 day |
| Active Claude hours | 49 | **54** | +4.5 |
| Total tokens | 366 M | **393 M** | +27 M |
| API-equivalent cost | $386 | **$414** | +$27 |
| Monthly services | $0 to $2 | **$0 to $2** | none while building |

They are spread over existing pull requests. The number stays 17.

**Real customers are not on this clock.** Licence, bank account and legal opinions decide that, and licensing can take 6 to 18 months ([gates](COMPLIANCE.md#4-gates)).

### How the days were calculated

| Assumption | Accelerated | Expected | Conservative |
|---|---|---|---|
| Active Claude work a day | 6 h | 4 h | 3 h |
| Wait for one review, ordinary or critical | 4 or 5 h | 7 or 11 h | 1.1 or 1.7 days, two rounds |
| Your approval to merge | 2 h | 6 h | 18 h |
| Extra time for surprises | 15% | 25% | 35% |

- One Claude session builds at a time. The next part starts on top of work that has passed its FIRST review, while the SECOND review runs beside it. Nothing merges out of order.
- Active hours are Claude's own working time: writing, running tests, fixing. They are small because writing is fast. **Waiting for reviews is the larger part of the calendar.**
- FIRST (ChatGPT) and SECOND (Codex) are counted as waiting time only. Their own cost is not in this plan. No FIRST or SECOND review has been measured yet.

## 2. Pull requests

**17 pull requests** in five phases, down from 32. Money, sign-in, permissions, settlement and personal documents each keep their own (**critical**). The rest is grouped.

| PR | Deliverable | Reused | We write | Needs | Done when |
|---|---|---|---|---|---|
| | **Phase 1: first release** | | | | |
| 1 | Project runs. Site and admin in three languages and themes | Next.js, NestJS, shadcn/ui, admin kit, Caddy | Structure, Phoenix theme, health, jobs | | One command starts it from a fresh copy |
| 2 **critical** | Registration, **verified email, recovery, security notices**, sign-in, staff second factor, roles | Keycloak, Resend by SMTP | Neutral registration page, sessions, permissions, texts | 1 | Every role is refused what it may not do |
| 3 **critical** | Settings with preview and history, approval rules (one person by default), fresh sign-in, audit, currencies, company accounts | Admin kit, Zod | The settings mechanism | 2 | Sensitive settings refuse without a fresh sign-in |
| 4 **critical** | Ledger, wallets, reservations, corrections | PostgreSQL | Posting functions | 1 | Random and parallel tests never break the rules |
| 5 **critical** | Rate sources, manual prices, price levels, **commission and price validity rules, market hours and refresh schedules**, preview, public and own rates | Frankfurter, decimal library | Price and commission engine | 3 | Preview equals result, also at the threshold. No leak of private prices |
| 6 **critical** | Manual KYC, customer bank accounts, files | sharp, admin kit | Rules, review screens | 3 | No document opens outside its case |
| 7 **critical** | **Purchase and deposit from request to wallet**, with claiming, commission, deadlines and late payment | pg-boss, admin kit | Workflow, settlement | 4, 5, 6 | One credit, even with two approvals at once |
| 8 | Telegram alerts, site notices, **support button, email texts and branding** | grammY | Messages, delivery, two small editors | 3 | Every alert type arrives. No private data in it |
| 9 | First reports, sample data, restore test, demonstration | Playwright, restic | Queries, guide | 7, 8 | The demonstration below runs without help |
| | **Phase 2: all services** | | | | |
| 10 **critical** | Conversion and withdrawal | Same workflow | Two new types, payout steps | 7 | Uncertain money is never released |
| 11 **critical** | Crypto purchase and delivery, both ways to pay | Same workflow | Address checks, delivery steps | 10 | Nobody can send twice through the platform |
| 12 | Channel posts on a schedule, per price level | grammY, pg-boss | Templates, schedule | 5, 8 | Never repeats by itself |
| | **Phase 3: reports and administration** | | | | |
| 13 **critical** | Full reports, exports, bank check, expenses, profit data | ExcelJS, admin kit | Queries, checks | 11 | Every total equals the ledger. Margin, commission and costs stay apart |
| 14 | Content, translations, branding, notice texts, custom roles, import and export | Admin kit | Editors | 9 | A non-technical person makes ten changes alone |
| | **Phase 4: complete test system** | | | | |
| 15 | Full journeys, speed, accessibility, defects | Playwright | Tests and fixes | 12, 13, 14 | All journeys pass in three languages and both themes |
| | **Phase 5: pilot readiness, software part** | | | | |
| 16 **critical** | Screening, monitoring, retention, malware scan, passkeys, runbooks | ClamAV, Keycloak | Case steps, rules | 15 | Gate G3 and G4 software points met |
| 17 | Fixes from the outside security test and accountant | | Fixes | 16 | No open critical or high finding |

### Time and usage per pull request, expected case

| PR | Dev h | Test h | FIRST wait | SECOND wait | Fix h | Days, start to merge | Input | Output | Total usage | API-equivalent |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 1.2 | 0.6 | 0.3 | 0.3 | 0.5 | 1 to 3 | 3 K | 260 K | 21 M | $22 |
| 2 | 1.3 | 1.1 | 0.45 | 0.45 | 0.9 | 2 to 4 | 3 K | 340 K | 28 M | $30 |
| 3 | 1.4 | 0.8 | 0.45 | 0.45 | 0.8 | 3 to 6 | 3 K | 350 K | 28 M | $30 |
| 4 | 1.1 | 1.2 | 0.45 | 0.45 | 0.9 | 2 to 6 | 3 K | 290 K | 23 M | $25 |
| 5 | 1.8 | 1.7 | 0.45 | 0.45 | 1.3 | 5 to 8 | 4 K | 450 K | 37 M | $39 |
| 6 | 1.2 | 0.8 | 0.45 | 0.45 | 0.7 | 6 to 9 | 3 K | 310 K | 25 M | $27 |
| 7 | 1.6 | 1.9 | 0.45 | 0.45 | 1.4 | 8 to 11 | 4 K | 410 K | 33 M | $35 |
| 8 | 0.9 | 0.8 | 0.3 | 0.3 | 0.5 | 7 to 10 | 2 K | 180 K | 15 M | $15 |
| 9 | 0.9 | 1.2 | 0.3 | 0.3 | 0.8 | 10 to 13 | 2 K | 180 K | 15 M | $15 |
| 10 | 1.3 | 1.5 | 0.45 | 0.45 | 1.1 | 10 to 14 | 3 K | 340 K | 27 M | $29 |
| 11 | 1.1 | 1.2 | 0.45 | 0.45 | 0.9 | 12 to 15 | 3 K | 290 K | 24 M | $25 |
| 12 | 0.6 | 0.5 | 0.3 | 0.3 | 0.4 | 9 to 12 | 1 K | 130 K | 11 M | $11 |
| 13 | 1.3 | 1.1 | 0.45 | 0.45 | 0.9 | 14 to 17 | 3 K | 330 K | 27 M | $29 |
| 14 | 1.3 | 0.8 | 0.3 | 0.3 | 0.6 | 12 to 14 | 3 K | 270 K | 22 M | $23 |
| 15 | 1.1 | 2.0 | 0.3 | 0.3 | 1.2 | 15 to 18 | 2 K | 240 K | 20 M | $20 |
| 16 | 1.3 | 1.2 | 0.45 | 0.45 | 1.0 | 17 to 20 | 3 K | 340 K | 27 M | $29 |
| 17 | 0.5 | 1.0 | 0.3 | 0.3 | 0.6 | 18 to 20 | 1 K | 120 K | 9.8 M | $10 |

### Per phase, expected case

| Phase | PRs | Dev h | Test h | FIRST waits | SECOND waits | Fix h | Finished: accelerated, **expected**, conservative | Input | Output | Total usage | API-equivalent |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 First release | 9 | 11.4 | 10.0 | 3.6 | 3.6 | 7.8 | 6, **13**, 35 | 26 K | 2.8 M | 225 M | $238 |
| 2 All services | 3 | 3.0 | 3.2 | 1.2 | 1.2 | 2.4 | 7, **15**, 42 | 7 K | 0.8 M | 62 M | $66 |
| 3 Reports, administration | 2 | 2.6 | 1.9 | 0.8 | 0.8 | 1.5 | 7, **17**, 47 | 6 K | 0.6 M | 49 M | $51 |
| 4 Complete test system | 1 | 1.1 | 2.0 | 0.3 | 0.3 | 1.2 | 8, **18**, 51 | 2 K | 0.2 M | 20 M | $20 |
| 5 Pilot readiness, software | 2 | 1.9 | 2.2 | 0.8 | 0.8 | 1.6 | 9, **20**, 58 | 4 K | 0.5 M | 37 M | $39 |
| **Total** | 17 | 19.9 | 19.3 | 6.6 | 6.6 | 14.5 | 9, **20**, 58 | 45 K | 4.8 M | 393 M | $414 |

"Waits" are calendar days for one review each. "Days" is start to merge, including waits, so rows overlap and do **not** add up. "Total usage" is mostly cached text that is read again and costs little.

### Milestones

Each pull request is counted once.

| Milestone | PRs | Accelerated | **Expected** | Conservative | Active hours, expected |
|---|---|---|---|---|---|
| A First running app | 1 | Day 1 | **Day 3** | Day 7 | 2.3 |
| B First usable sandbox demonstration | 2, 3, 5, 6, 7, 8 | Day 5 | **Day 11** | Day 32 | 20.8 |
| C Complete first customer and admin flow, polished | 9 | Day 6 | **Day 13** | Day 35 | 2.8 |
| D Wallet and accounting core | 4 | Day 3 | **Day 6** | Day 18 | 3.2 |
| E Conversion and withdrawal added | 10 | Day 6 | **Day 14** | Day 38 | 3.9 |
| F Crypto purchase and delivery | 11 | Day 7 | **Day 15** | Day 42 | 3.2 |
| G Reports and admin settings | 13, 14 | Day 7 | **Day 17** | Day 47 | 6.0 |
| H Feature-complete test system | 12, 15 | Day 8 | **Day 18** | Day 51 | 5.8 |
| I Pilot readiness, software part | 16, 17 | Day 9 | **Day 20** | Day 58 | 5.6 |
| **Total** | 17 | Day 9 | **Day 20** | Day 58 | 53.7 |

| Milestone | Split of expected hours: build | Self-review | Automated tests | FIRST fixes | SECOND fixes | Final regression | Review waits, days | Outside blockers |
|---|---|---|---|---|---|---|---|---|
| A | 1.0 | 0.2 | 0.6 | 0.2 | 0.1 | 0.2 | 0.6 | Server, D-18 |
| B | 7.0 | 1.2 | 7.0 | 2.1 | 1.5 | 2.1 | 5.1 | None |
| C | 0.7 | 0.1 | 1.2 | 0.2 | 0.2 | 0.3 | 0.6 | Your demonstration |
| D | 0.9 | 0.2 | 1.2 | 0.3 | 0.2 | 0.3 | 0.9 | None |
| E | 1.1 | 0.2 | 1.5 | 0.4 | 0.3 | 0.4 | 0.9 | None |
| F | 1.0 | 0.2 | 1.2 | 0.3 | 0.2 | 0.3 | 0.9 | None |
| G | 2.2 | 0.4 | 1.9 | 0.6 | 0.4 | 0.6 | 1.5 | Profit formula for that report |
| H | 1.4 | 0.3 | 2.5 | 0.5 | 0.4 | 0.7 | 1.2 | None |
| I | 1.6 | 0.3 | 2.2 | 0.5 | 0.4 | 0.6 | 1.5 | **Licence, bank, counsel, outside test** |

Installing on the test server and joining the parts is inside PR 1, 9, 15 and 16, and in the time for surprises.

## 3. The first ten days

**Target: a real path from registration to a credited wallet, with test money.** In the expected case that path is merged on **Day 11**, and the polished release on Day 13. On Day 10 it can be shown from the branch, before its last review is closed.

| Priority | Shown on Day 10 | Comes from |
|---|---|---|
| Must | Running site and admin, three languages, dark and light, phone and desktop | 1 |
| Must | Registration with verified email, recovery, admin sign-in with second factor, roles | 2 |
| Must | Currencies, company accounts, settings with history | 3 |
| Must | Wallets on the real ledger, with test money | 4 |
| Must | Manual and mock rates, price levels, commission and validity rules, refresh schedule, public and personal prices | 5 |
| Must | Manual KYC and customer bank accounts, with sample documents | 6 |
| Must | Purchase request, queue, payment details, receipt, bank check, one credit | 7 |
| Must | Telegram alerts | 8 |
| Should | Support button, email text editor | 8 |
| Should | Simple reports, demonstration data, guide | 9, lands on Day 13 |

**What comes next, in order:** conversion and withdrawal, crypto purchase, channel posts, full reports, remaining admin screens.

**If it goes faster:** PR 12 (channel posts) is first, because it depends only on finished parts. **If it goes slower:** cut in this order: the email text editor (8, fixed texts remain), reports (9), configurable document rules (6, one fixed set instead), deposits as a separate button (7).

**If the ledger review is still open on Day 8,** the demonstration runs from the branch and the screens say "review not finished". We do not replace the ledger with pretend balances.

| Day | Work | Reviews running | Result |
|---|---|---|---|
| 1 | PR 1, start PR 2 | 1 | Project runs |
| 2 | PR 2, PR 4 | 1, 2 | Site and admin open in three languages |
| 3 | PR 4, PR 3 | 2, 4 | Sign-in works |
| 4 | PR 3 and fixes | 2, 4, 3 | Wallet and ledger pass their tests |
| 5 | PR 5 | 3, 4 | Settings and company accounts work. **Scope check with you** |
| 6 | PR 5, PR 6 | 3, 5 | Prices and commissions per level |
| 7 | PR 6, PR 7, PR 8 | 5, 6 | KYC and bank accounts work |
| 8 | PR 7, PR 8 | 6, 8, 7 | Alerts arrive. First full purchase on the branch |
| 9 | Fixes, PR 9 | 7, 8 | Settlement review closing |
| 10 | Demonstration from the branch, fixes | 7, 9 | **Registration to wallet, shown** |
| 11 | Fixes | 9 | Registration to wallet, merged |
| 12, 13 | Fixes, full test run | 9 | First release |

### Demonstration
1. A customer registers in Persian on a phone, confirms the email, sends sample documents and a bank account.
2. A Telegram alert arrives. A reviewer asks for a correction, then approves.
3. An administrator changes a price level. The customer's rate changes, the public one does not.
4. The customer sees a commission for 999 USD and none for 1,000 USD, and requests 1,000 USD. Staff send payment details. The customer uploads a receipt.
5. **Two staff members approve at the same moment. The wallet is credited once.**
6. The receipt, history, ledger entries and report all show the same numbers.
7. The rate source is switched off. Quotes stop and an alert arrives.

### Critical path

```mermaid
flowchart LR
  P1[1 Foundation] --> P2[2 Sign-in] --> P3[3 Settings] --> P5[5 Prices] --> P7[7 Purchase]
  P1 --> P4[4 Ledger] --> P7
  P3 --> P6[6 KYC] --> P7
  P3 --> P8[8 Alerts] --> P9[9 Release]
  P7 --> P9
  P7 --> P10[10 Convert, withdraw] --> P11[11 Crypto] --> P13[13 Reports] --> P15[15 Complete]
  P8 --> P12[12 Channel] --> P15
  P9 --> P14[14 Admin] --> P15
  P15 --> P16[16 Pilot controls]
```

Can run beside the main line: 4 with 2 and 3, 6 with 5, 8 with 7, 12 and 14 with 10 to 13. A second Claude session could build these at the same time. It would save about two days but double the review traffic, so we do not plan on it.

## 4. Reviews

Order for every pull request: Claude builds, reviews and tests, then FIRST, fixes, SECOND, fixes, full test run, your approval, merge. Each one says what to look at first, how it was tested and how to undo it.

**The fastest gain is yours:** agree one fixed time in the morning and one in the evening for passing reviews along. Each extra day of waiting on a critical review moves the end by up to a day.

## 5. Costs

Checked on 2026-12-31 unless marked as an assumption. Nothing has been bought.

| Group | Item | Monthly |
|---|---|---|
| **Development and test system** | Own server, open source parts, mock and free rates, Telegram | $0 |
| | Email: mock in tests, [Resend](https://resend.com/pricing) free plan for a real one, up to 100 a day | $0 |
| | Domain, if a new one is wanted | $1 to $2 (assumption) |
| | **Total** | **$0 to $2** |
| **First limited operation** | Same parts, staff-entered prices, Resend free plan | $0 |
| | Resend Pro, only above 100 emails a day. At about 8 emails per new customer (assumption) that is some 12 new customers a day. Needs your approval | $20 |
| | AlanChand feed, if cleared: 70 to 150 USDT a year | $6 to $13 |
| | CoinGecko, if automatic crypto prices are wanted | $35 |
| | Off-site backup space | $0 to $5 (assumption) |
| | **Total** | **$0 to about $75** |
| **Depends on use** | Sanctions screening, [Didit](https://didit.me/pricing/) | $0.20 a person |
| | Automated identity check, optional | $0.33 a person |
| | Bank and network fees | Unknown until bank and venue are chosen |
| | Staff time | Probably the largest cost |
| **Optional later** | Error tracking on own server, Veriff or Sumsub, address screening | $0, from $49, by quote |
| **AI tools** | Claude: [TOKEN-BUDGET.md](TOKEN-BUDGET.md). ChatGPT and Codex are separate and not estimated | |

**Legal, licence and outside security test: no number yet.** They depend on country and scope. Ask two or three law firms for a fixed price for the entity, licence, customer money and sanctions opinion. Ask three security firms against a written scope after PR 15. These costs can exceed everything else here.

GitHub runs tests free for public repositories. After the repository becomes private (D-20) a monthly allowance applies. Check it then.

## 6. Risk register

| # | Risk | Chance | Effect | Response | Owner |
|---|---|---|---|---|---|
| 1 | Holding customer money or exchanging currency needs a licence we do not have | High | No launch | Start D-6 now | Product Owner |
| 2 | Rial wallets, Iranian sources or residents of Iran lead to sanctions or a closed bank account | High without a policy | Business stops, personal exposure | D-7, D-17. Built with test data, switched off in public | Product Owner |
| 3 | Preferred rate sources give no permission | High | No automatic market price | Manual prices always work. International sources for information | Product Owner asks |
| 4 | Reviews wait | High | Each day moves the end | Two fixed times a day, one named person | Product Owner |
| 5 | Payment approved without money, through a false receipt or a mistake | Medium | Direct loss | Bank first, unique bank reference, daily bank check, second approval ready | Finance |
| 6 | Wallet credited twice | Low | Direct loss | Lock, unique ledger key, parallel tests | Claude |
| 7 | Payout or crypto sent twice | Medium | Direct loss | Claim that never expires, one active payout, uncertain state, limits in bank and wallet | Operations |
| 8 | Price moves while a transfer is on its way | High | Loss on a trade | Validity rules per pair and market condition, margins, limit on locked amounts | Finance |
| 9 | Wrong price level, or partner price leaks | Medium | Lost margin, lost trust | Checks before publishing, preview, separate address | Administrator |
| 10 | Bank takes money back after it was credited | Medium | Loss | Verified accounts, limits for new customers, reversal steps | Finance |
| 11 | False identity documents pass a manual check | High | Fraud | Low limits, video call, automated second opinion later | Compliance |
| 12 | Keycloak or the admin kit takes longer than planned | Medium | One to three days | Better Auth or own layout as fallback, decided by the end of PR 2 | Claude |
| 13 | Serious flaw in Keycloak or Next.js | High over a year | Account takeover | Named person, patches within days | Product Owner |
| 14 | Own server fails | Medium | Downtime, data loss | Second server, tested restore | Product Owner |
| 15 | Profit formula arrives late | Medium | No profit report | Data saved from the start | Product Owner |
| 16 | Test system mistaken for a real exchange | Medium | Legal and trust damage | Access control, banner, test money only | Product Owner |
| 17 | One person makes a mistake or cheats, and nobody else looks | Medium | Direct loss | [One-person operation](SECURITY.md#9-one-person-operation). Second approval before the pilot, on advice | Product Owner |
| 18 | Public repository shows design details, or a secret slips in | Medium | Easier attack | Scans before commit and in CI, private before real customers | Claude, Product Owner |
| 19 | Resend stops the account or the daily limit is reached | Medium | Nobody can register or recover | Spare SMTP provider, count and alert, priority for sign-in emails | Claude |
| 20 | Estimates are wrong | Medium | Dates move | Measured after PR 1, new plan after PR 9 | Claude |
