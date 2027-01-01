# Delivery plan

Recalculated for the final product refinements. These are planning estimates. Nothing has been built yet, so they are measured again after PR 1 and after the first release. Tokens and cost: [TOKEN-BUDGET.md](TOKEN-BUDGET.md).

## 1. Summary, expected case

| | Accelerated | **Expected** | Conservative |
|---|---|---|---|
| First running app (PR 1) | Day 1 | **Day 3** | Day 7 |
| First useful sandbox: registration to wallet (PR 1 to 8) | Day 6 | **Day 13** | Day 34 |
| Complete first release (with 3b, 7b, 6b, 9) | Day 8 | **Day 18** | Day 49 |
| All customer services and treasury (with 10 to 12) | Day 9 | **Day 21** | Day 56 |
| **Feature-complete test system** (PR 15) | Day 11 | **Day 26** | Day 71 |
| Software ready for a pilot (PR 17), without outside waiting | Day 12 | **Day 28** | Day 78 |
| Active Claude hours | 54 | **79** | 144 |
| Pull requests | 22 | **22** | 22 |
| Total token usage | 270 M | **568 M** | 1366 M |
| API-equivalent cost | $325 | **$599** | $1330 |
| Monthly infrastructure while building | $0 to $2 | **$0 to $2** | $0 to $2 |
| Earliest realistic pilot | Set by licence and bank, not by software | **Set by licence and bank, not by software** | Set by licence and bank, not by software |

A "day" is a calendar day on which someone can pass work between the reviewers. Days count from your approval.

**Suggested promise to others:** first release in 23 days, feature-complete test system in 34. That is the expected case with some room for problems. Day 18 for the first release has no spare time in it.

**How the expected case changed.** The final refinements add work that did not exist before: video verification, role editor, manual quotes and requests by staff, several payment instructions, Automation Center, treasury and matched results. Nothing was made faster to hide that.

| | Revision 3 | After the FIRST review | **Now** | Change by the refinements |
|---|---|---|---|---|
| Registration to credited wallet, merged (PR 1 to 8) | Day 10 | Day 11 | **Day 13** | +2 days |
| Complete first release | Day 11 | Day 13 | **Day 18** | +5 days |
| Feature-complete test system (PR 15) | Day 17 | Day 19 | **Day 26** | +7 days |
| Software ready for a pilot | Day 19 | Day 21 | **Day 28** | +7 days |
| Pull requests | 17 | 17 | **22** | +5 |
| Active Claude hours | 49.2 | 57.1 | **78.7** | +21.6 |
| Total tokens | 366 M | 412 M | **568 M** | +156 M |
| API-equivalent cost | $386 | $433 | **$599** | +$166 |
| Monthly services | $0 to $2 | $0 to $2 | **$0 to $2** | none |

| What costs how much, expected case | Hours | Tokens | API-equivalent |
|---|---|---|---|
| Video verification (6b) | 3.2 | 23 M | $24 |
| Roles, limits, staff accounts, manual email check (2, 3b) | 3.1 | 24 M | $25 |
| Manual quotes and requests by staff (7b) | 3.0 | 23 M | $25 |
| Several payment instructions, notes (3, 7) | 1.1 | 6.8 M | $7 |
| Rate source settings (5) | 0.6 | 4.7 M | $5 |
| Customer notifications (8) | 0.7 | 6.3 M | $6 |
| Automation Center (9) | 0.9 | 7.3 M | $7 |
| Treasury and suppliers (4, 10b) | 3.9 | 30 M | $32 |
| Matching and results (13b) | 3.3 | 22 M | $24 |
| Telegram schedules (12) | 0.5 | 3.4 M | $3 |
| Longer final tests, small changes (1, 10, 11, 13 to 17) | 1.2 | 6.5 M | $7 |
| **Together** | **21.6** | **156 M** | **$166** |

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

**22 pull requests** in five phases. The numbers 1 to 17 stay as they were reviewed. New ones have a letter: 3b, 6b, 7b, 10b, 13b. **The order is the order of this table,** not of the numbers. Money, sign-in, permissions, settlement and personal documents each keep their own (**critical**). The rest is grouped.

| PR | Deliverable | Reused | We write | Needs | Done when |
|---|---|---|---|---|---|
| | **Phase 1a: core, registration to wallet** | | | | |
| 1 | Project runs. Site and admin in three languages and themes | Next.js, NestJS, shadcn/ui, admin kit, Caddy | Structure, Phoenix theme, health, jobs | | One command starts it from a fresh copy |
| 2 **critical** | Registration, verified email, recovery, security notices, sign-in, staff second factor, **permission list, closed by default, starting roles** | Keycloak, Resend by SMTP, `@nestjs/authorization` | Neutral registration page, sessions, permission checks, texts | 1 | Every role is refused what it may not do. A route without a check is closed |
| 4 **critical** | Ledger, wallets, reservations, corrections, entries for debt, refunds and returns, **treasury accounts, opening balances** | PostgreSQL | Posting functions | 1 | Random and parallel tests never break the rules |
| 3 **critical** | Settings with preview and history, approval rules (one person by default), publishing as one group, fresh sign-in, audit, currencies, company accounts **with fields per country, personal limits with counter (zero at the start) and a plain form** | Admin kit, Zod | The settings mechanism | 2 | Sensitive settings refuse without a fresh sign-in |
| 5 **critical** | **Rate source settings with fallback, test, health, publishing by itself or after confirmation**, manual rates, price levels, commission, price validity and exposure rules, market hours, preview, public and own rates | Frankfurter, decimal library | Price and commission engine, readers against samples | 3 | Preview equals result, also at the threshold. No leak of private prices. Changed format leads to fallback, not to a wrong price |
| 6 **critical** | Manual KYC with documents front and back, screening result typed in by the reviewer, customer bank accounts, files | sharp, admin kit | Rules, review screens | 3 | No document opens outside its case |
| 8 | **Customer notifications: events, channels, texts, history.** Telegram alerts, site notices, support button | grammY | Messages, delivery, editors | 3 | Every alert type arrives. No private data in it. Security notices cannot be switched off |
| 7 **critical** | Purchase and deposit from request to wallet, with claiming, commission, deadlines, late payment, bank transactions, versions of terms, exposure limits, refund records, **several payment instructions, room on receiving accounts, free stock, personal limits enforced, trades with legs, daily record of the closing time, notes** | pg-boss, admin kit | Workflow, settlement | 4, 5, 6 | One credit, even with two approvals at once and two transfers. **Money on another account never releases the first reservation early** |
| | **Phase 1b: complete first release** | | | | |
| 3b **critical** | **Role editor, full editor for personal limits, staff accounts, history, assisted registration if the Keycloak proof succeeds** | Admin kit, Keycloak | Editor, protections | 3 | Nobody can raise their own rights, also not through the API |
| 7b **critical** | **Enquiries: manual quotes, requests created by staff**, duplicates | Same workflow | Queue, quote editor, offers | 7, 8 | Nothing binds before the customer accepts |
| 6b **critical** | **Video verification:** recording, challenge, conversion, review | Browser functions, FFmpeg | Recorder, review screen | 6 | Works on a real iPhone and a real Android phone. A used challenge is refused |
| 9 | **Automation Center**, first reports, sample data, restore test, demonstration | Playwright, restic | Status page, queries, guide | 7, 8, 3b, 6b, 7b | The demonstration below runs without help |
| | **Phase 2: all services** | | | | |
| 10 **critical** | Conversion, withdrawal, sending refunds, returns, replacement after a wrong transfer, bank recalls also in parts, daily comparison | Same workflow | Two new types, payout attempts, recall cases | 7 | Uncertain money is never released. No wallet below zero after a recall |
| 11 **critical** | Crypto purchase and delivery, both ways to pay | Same workflow | Address checks, delivery steps | 10 | Nobody can send twice through the platform |
| 10b **critical** | **Treasury: suppliers, supplier deals in parts, outside trades, own transfers, costs, owner capital** | Admin kit | Commands, reconciliation | 10 | Every bank line has an explanation |
| 12 | Channel posts, **fixed times and repeating windows**, per price level, several channels | grammY, pg-boss | Templates, schedules | 5, 8 | Never repeats by itself |
| | **Phase 3: reports and administration** | | | | |
| 13 **critical** | Full reports, exports, bank check | ExcelJS, admin kit | Queries, checks | 11, 10b | Every total equals the ledger. Margin, commission and costs stay apart |
| 14 | Content, translations, branding, returned emails, import and export | Admin kit | Editors | 9 | A non-technical person makes ten changes alone |
| 13b **critical** | **Matching, open positions, closing a day, operational result with TRY and USD** | | Matching function, reports | 13 | The owner's examples give exactly 42,500,000 and 27,500,000 |
| | **Phase 4: complete test system** | | | | |
| 15 | Full journeys, speed, accessibility, defects | Playwright | Tests and fixes | 12, 13b, 14 | All journeys pass in three languages and both themes |
| | **Phase 5: pilot readiness, software part** | | | | |
| 16 **critical** | Screening, monitoring, retention, malware scan, passkeys, runbooks | ClamAV, Keycloak | Case steps, rules | 15 | Gate G3 and G4 software points met |
| 17 | Fixes from the outside security test and accountant | | Fixes | 16 | No open critical or high finding |

### Dependencies checked

| Point | How it is solved |
|---|---|
| PR 7 causes alerts and notices, but delivery comes with PR 8 | Events are saved from PR 1 on. PR 7 is tested against the saved events. Both are merged before PR 9 |
| Emails are needed in PR 2, the email editor comes in PR 8 | Fixed texts first |
| Exposure rules are settings, enforcement needs requests | Rules in PR 5, enforcement in PR 7 |
| KYC approval needs screening, automatic screening is in PR 16 | In PR 6 the reviewer records the result of a manual check. Sample data only |
| PR 7 can decide a refund, sending belongs to payouts | PR 7 records it as "refund payable". **Sending works from PR 10.** Test money only, so nobody waits for real money |
| Recalls after withdrawal need payouts | Entries and tests in PR 4, restrictions in PR 7, cases in PR 10 |
| Payouts need a bank comparison, the full one is in PR 13 | PR 10 explains payouts, wrong transfers, recalls and their costs. PR 10b adds the other [kinds](TREASURY-AND-PNL.md#every-outgoing-line-has-one-explanation). PR 13 reports them |
| Channel posts need prices and Telegram | PR 5 and 8, as before |
| Roles are needed in PR 2, the editor comes in 3b | Checks and starting roles in PR 2. The editor only changes data |
| PR 7 moves test money and needs personal limits, the editor comes in 3b | Records, counter, check and a plain form in PR 3, zero at the start. No way around it in PR 7 |
| Report settings have their page in 13b, each day needs them from PR 7 | First settings are installed with PR 7, and each closing time is recorded. A late job changes nothing |
| Recalls in parts need ledger, cases and matching | Entries and running totals in PR 4, cases in PR 10, matching in 13b |
| Results come in 13b, data is needed from the first deal | Accounts in PR 4, a trade record with every settlement from PR 7 |
| Supplier purchases come in 10b, limits need stock figures in PR 7 | Opening balances and a dated figure entered by staff |
| Staff offers need customer notices | 7b after 8 |
| KYC rules can ask for a video before 6b exists | The rule cannot be published until then. Assisted check instead |
| Automation Center needs jobs that come later | It lists what exists. Each later PR adds its lines |

### Time and usage per pull request, expected case

| PR | Dev h | Test h | FIRST wait | SECOND wait | Fix h | Days, start to merge | Input | Output | Total usage | API-equivalent |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 1.2 | 0.6 | 0.3 | 0.3 | 0.5 | 1 to 3 | 3 K | 260 K | 21 M | $22 |
| 2 | 1.5 | 1.3 | 0.45 | 0.45 | 1.1 | 2 to 5 | 3 K | 380 K | 31 M | $33 |
| 3 | 1.5 | 0.9 | 0.45 | 0.45 | 0.9 | 4 to 7 | 3 K | 380 K | 31 M | $33 |
| 4 | 1.3 | 1.5 | 0.45 | 0.45 | 1.1 | 2 to 7 | 3 K | 340 K | 28 M | $30 |
| 5 | 2.1 | 2.0 | 0.45 | 0.45 | 1.6 | 5 to 9 | 5 K | 520 K | 42 M | $44 |
| 6 | 1.2 | 0.8 | 0.45 | 0.45 | 0.7 | 7 to 10 | 3 K | 320 K | 26 M | $28 |
| 7 | 2.2 | 2.6 | 0.45 | 0.45 | 1.9 | 9 to 13 | 5 K | 550 K | 44 M | $47 |
| 8 | 1.2 | 1.0 | 0.3 | 0.3 | 0.7 | 7 to 12 | 3 K | 270 K | 22 M | $22 |
| 3b | 1.0 | 1.0 | 0.45 | 0.45 | 0.8 | 10 to 14 | 2 K | 270 K | 21 M | $23 |
| 7b | 1.1 | 1.1 | 0.45 | 0.45 | 0.8 | 11 to 15 | 3 K | 290 K | 23 M | $25 |
| 6b | 1.0 | 1.2 | 0.45 | 0.45 | 0.9 | 12 to 16 | 2 K | 270 K | 22 M | $24 |
| 9 | 1.3 | 1.5 | 0.3 | 0.3 | 1.0 | 15 to 18 | 3 K | 270 K | 22 M | $23 |
| 10 | 1.7 | 1.9 | 0.45 | 0.45 | 1.4 | 13 to 17 | 4 K | 430 K | 34 M | $37 |
| 11 | 1.2 | 1.2 | 0.45 | 0.45 | 0.9 | 16 to 19 | 3 K | 310 K | 25 M | $27 |
| 10b | 1.3 | 1.3 | 0.45 | 0.45 | 1.0 | 17 to 20 | 3 K | 340 K | 27 M | $29 |
| 12 | 0.8 | 0.7 | 0.3 | 0.3 | 0.5 | 18 to 21 | 2 K | 170 K | 14 M | $14 |
| 13 | 1.3 | 1.1 | 0.45 | 0.45 | 0.9 | 19 to 22 | 3 K | 340 K | 28 M | $30 |
| 13b | 1.0 | 1.3 | 0.45 | 0.45 | 0.9 | 21 to 24 | 2 K | 270 K | 22 M | $24 |
| 14 | 1.2 | 0.8 | 0.3 | 0.3 | 0.6 | 20 to 23 | 3 K | 260 K | 21 M | $21 |
| 15 | 1.3 | 2.4 | 0.3 | 0.3 | 1.5 | 22 to 26 | 3 K | 290 K | 23 M | $24 |
| 16 | 1.4 | 1.2 | 0.45 | 0.45 | 1.0 | 24 to 27 | 3 K | 350 K | 28 M | $30 |
| 17 | 0.6 | 1.0 | 0.3 | 0.3 | 0.6 | 26 to 28 | 1 K | 130 K | 11 M | $11 |

### Per phase, expected case

| Phase | PRs | Dev h | Test h | FIRST waits | SECOND waits | Fix h | Finished: accelerated, **expected**, conservative | Input | Output | Total usage | API-equivalent |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 First release | 12 | 16.8 | 15.6 | 5.0 | 5.0 | 12.0 | 8, **18**, 49 | 38 K | 4.1 M | 334 M | $353 |
| 2 All services, treasury | 4 | 5.0 | 5.2 | 1.6 | 1.6 | 3.9 | 9, **21**, 56 | 11 K | 1.2 M | 100 M | $107 |
| 3 Reports, results, administration | 3 | 3.6 | 3.2 | 1.2 | 1.2 | 2.5 | 10, **24**, 66 | 8 K | 0.9 M | 71 M | $75 |
| 4 Complete test system | 1 | 1.3 | 2.4 | 0.3 | 0.3 | 1.5 | 11, **26**, 71 | 3 K | 0.3 M | 23 M | $24 |
| 5 Pilot readiness, software | 2 | 2.0 | 2.2 | 0.8 | 0.8 | 1.6 | 12, **28**, 78 | 4 K | 0.5 M | 39 M | $41 |
| **Total** | 22 | 28.6 | 28.6 | 8.8 | 8.8 | 21.4 | 12, **28**, 78 | 65 K | 7.0 M | 568 M | $599 |

"Waits" are calendar days for one review each. "Days" is start to merge, including waits, so rows overlap and do **not** add up. "Total usage" is mostly cached text that is read again and costs little.

### Milestones

Each pull request is counted once. "FIRST" and "SECOND" reviews follow every pull request. Work on top of it starts after its FIRST review.

| Milestone | PRs | Accelerated | **Expected** | Conservative | Active hours, expected |
|---|---|---|---|---|---|
| A First running app | 1 | Day 1 | **Day 3** | Day 7 | 2.3 |
| B Registration to credited wallet | 2, 3, 5, 6, 8, 7 | Day 6 | **Day 13** | Day 34 | 25.3 |
| C Complete first release | 3b, 7b, 6b, 9 | Day 8 | **Day 18** | Day 49 | 12.7 |
| D Wallet and accounting core | 4 | Day 3 | **Day 7** | Day 19 | 4.0 |
| E Conversion and withdrawal | 10 | Day 8 | **Day 17** | Day 47 | 5.1 |
| F Crypto purchase and delivery | 11 | Day 8 | **Day 19** | Day 53 | 3.4 |
| G Treasury | 10b | Day 9 | **Day 20** | Day 56 | 3.6 |
| H Reports, results, admin settings | 13, 14, 13b | Day 10 | **Day 24** | Day 66 | 9.3 |
| I Feature-complete test system | 12, 15 | Day 11 | **Day 26** | Day 71 | 7.2 |
| J Pilot readiness, software part | 16, 17 | Day 12 | **Day 28** | Day 78 | 5.8 |
| **Total** | 22 | Day 12 | **Day 28** | Day 78 | 78.7 |

| Milestone | Split of expected hours: build | Self-review | Automated tests | FIRST fixes | SECOND fixes | Final regression | Review waits, days | Outside blockers |
|---|---|---|---|---|---|---|---|---|
| A | 1.0 | 0.2 | 0.6 | 0.2 | 0.1 | 0.2 | 0.6 | Server, D-18 |
| B | 8.3 | 1.5 | 8.7 | 2.5 | 1.8 | 2.6 | 5.1 | None |
| C | 3.8 | 0.7 | 4.8 | 1.2 | 0.9 | 1.4 | 3.3 | Your demonstration |
| D | 1.1 | 0.2 | 1.5 | 0.4 | 0.3 | 0.4 | 0.9 | None |
| E | 1.4 | 0.3 | 1.9 | 0.5 | 0.4 | 0.6 | 0.9 | None |
| F | 1.0 | 0.2 | 1.2 | 0.3 | 0.3 | 0.4 | 0.9 | None |
| G | 1.1 | 0.2 | 1.3 | 0.4 | 0.3 | 0.4 | 0.9 | None |
| H | 3.0 | 0.5 | 3.2 | 0.9 | 0.7 | 1.0 | 2.4 | Accountant, for the accounts only |
| I | 1.8 | 0.3 | 3.1 | 0.6 | 0.5 | 0.9 | 1.2 | None |
| J | 1.7 | 0.3 | 2.2 | 0.5 | 0.4 | 0.6 | 1.5 | **Licence, bank, counsel, outside test** |

Installing on the test server and joining the parts is inside PR 1, 9, 15 and 16, and in the time for surprises.

## 3. The first ten days

**Target: a real path from registration to a credited wallet, with test money.** In the expected case that path is merged on **Day 13** (before: Day 11), and the complete first release on Day 18.

**Is a Day 10 demonstration still possible? Only just.** PR 7 is expected to be finished on the branch **during** Day 10, before its first review. One lost review day moves it. We recommend to plan the demonstration for **Day 12** and to treat Day 10 as a bonus. Neither is a promise, and neither has to do with real customers.

| Priority | Shown in the demonstration | Comes from |
|---|---|---|
| Must | Running site and admin, three languages, dark and light, phone and desktop | 1 |
| Must | Registration with verified email, recovery, admin sign-in with second factor, starting roles | 2 |
| Must | Currencies, company accounts, settings with history | 3 |
| Must | Wallets on the real ledger, with test money and opening balances | 4 |
| Must | Manual and mock rates with fallback, price levels, commission and validity rules, public and personal prices | 5 |
| Must | Manual KYC and customer bank accounts, with sample documents | 6 |
| Must | Purchase request, queue, **one or two payment instructions**, receipts, bank check, one credit | 7 |
| Must | Telegram alerts, customer notices | 8 |
| After it | Role editor, requests by staff and manual quotes, video, Automation Center | 3b, 7b, 6b, 9 |

**The smallest useful release is PR 1 to 8.** You can already work with it while 3b, 7b, 6b and 9 follow. They come in this order because the first two are needed in daily work, and video can be replaced by an assisted check until it is ready.

**If it goes faster:** PR 12 (channel posts) is next, because it depends only on finished parts. **If it goes slower:** cut in this order: reports in 9, the text editor in 8 (fixed texts remain), configurable document rules in 6, deposits as a separate button in 7, video (6b) after the first release.

**If the ledger review is still open on Day 9,** the demonstration runs from the branch and the screens say "review not finished". We do not replace the ledger with pretend balances.

| Day | Work | Result |
|---|---|---|
| 1 | PR 1, start PR 2 | Project runs |
| 2, 3 | PR 2, PR 4 | Sign-in, wallet and ledger on the branch |
| 4 | PR 3 and fixes | Settings and company accounts work |
| 5, 6 | PR 5 | Prices, commissions, sources. **Scope check with you** |
| 7, 8 | PR 6, PR 8 | KYC, bank accounts, notices, alerts |
| 9, 10 | PR 7, start PR 3b | First full purchase on the branch. **Earliest demonstration** |
| 11, 12 | Fixes, PR 7b, start PR 6b | **Recommended demonstration, Day 12** |
| 13 | Fixes, PR 6b | **Registration to wallet, merged** |
| 14 to 16 | Fixes, PR 10 begins, PR 9 | Roles, manual quotes and video merged |
| 17, 18 | Fixes, full test run | Complete first release |

### Demonstration
1. A customer registers in Persian on a phone, confirms the email, sends sample documents and a bank account.
2. A Telegram alert arrives. A reviewer asks for a correction, then approves.
3. An administrator changes a price level. The customer's rate changes, the public one does not.
4. The customer sees a commission for 999 USD and none for 1,000 USD, and requests 1,000 USD. A second request is paid to **two** accounts: staff send both details, the customer uploads two receipts.
5. **Two staff members approve at the same moment. The wallet is credited once.**
6. The receipt, history, ledger entries and report all show the same numbers.
7. The rate source is switched off. Automatic quotes stop, an alert arrives, and the rest of the site works.
8. Complete first release: the customer asks for a price, an employee sends a manual quote, and the customer accepts. An administrator repairs the source in the Automation Center.

### Critical path

```mermaid
flowchart LR
  P1[1 Foundation] --> P2[2 Sign-in] --> P3[3 Settings] --> P5[5 Prices] --> P7[7 Purchase]
  P1 --> P4[4 Ledger] --> P7
  P3 --> P6[6 KYC] --> P7
  P6 --> P6b[6b Video] --> P9[9 First release]
  P3 --> P8[8 Notices, alerts] --> P7b[7b Manual quotes] --> P9
  P7 --> P7b
  P3 --> P3b[3b Roles] --> P9
  P7 --> P10[10 Convert, withdraw] --> P11[11 Crypto] --> P13[13 Reports] --> P13b[13b Result] --> P15[15 Complete]
  P10 --> P10b[10b Treasury] --> P13
  P8 --> P12[12 Channel] --> P15
  P9 --> P14[14 Admin] --> P15
  P15 --> P16[16 Pilot controls] --> P17[17 Fixes]
```

Can run beside the main line: 4 with 2 and 3, 6 with 5, 8 with 7, 3b and 6b with 7 and 7b, 12 and 14 with 10 to 13. A second Claude session could build these at the same time. It would save about two days but double the review traffic, so we do not plan on it.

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
| 8 | Price moves while a transfer is on its way | High | Loss on a trade | Validity rules per pair and market condition, margins, [exposure limits](WORKFLOWS.md#10-exposure-limits) | Finance |
| 9 | Wrong price level, or partner price leaks | Medium | Lost margin, lost trust | Checks before publishing, preview, separate address | Administrator |
| 10 | Bank takes money back after it was credited | Medium | Loss | Verified accounts, limits for new customers, [debt and recovery rules](LEDGER.md#4-when-a-bank-takes-money-back) | Finance |
| 11 | False identity documents or a fake video pass a manual check | High | Fraud | Random challenge, low limits, live call, automated second opinion later | Compliance |
| 12 | Keycloak or the admin kit takes longer than planned | Medium | One to three days | Better Auth or own layout as fallback, decided by the end of PR 2 | Claude |
| 13 | Serious flaw in Keycloak or Next.js | High over a year | Account takeover | Named person, patches within days | Product Owner |
| 14 | Own server fails | Medium | Downtime, data loss | Second server, tested restore | Product Owner |
| 15 | The accountant sees the result model differently | Medium | Report changes | All trades saved, policy has versions, accounting profit kept apart | Product Owner |
| 16 | Test system mistaken for a real exchange | Medium | Legal and trust damage | Access control, banner, test money only | Product Owner |
| 17 | One person makes a mistake or cheats, and nobody else looks | Medium | Direct loss | [One-person operation](SECURITY.md#9-one-person-operation). Second approval before the pilot, on advice | Product Owner |
| 18 | Public repository shows design details, or a secret slips in | Medium | Easier attack | Scans before commit and in CI, private before real customers | Claude, Product Owner |
| 19 | Resend stops the account or the daily limit is reached | Medium | Nobody can register or recover | Spare SMTP provider, count and alert, priority for sign-in emails | Claude |
| 20 | Video recording fails on some phones or inside other apps | Medium | Customers give up | Test on real phones, camera app as second way, assisted check | Claude |
| 21 | A receiving account may not be used for customer money, or splitting is seen as avoiding limits | Medium | Account closed, legal trouble | D-29, limits on the total, compliance review | Product Owner |
| 22 | Scope grows again before the first release | High | Each addition moves the end | New wishes go to the roadmap after PR 1 starts | Product Owner |
| 23 | Estimates are wrong | Medium | Dates move | Measured after PR 1, new plan after PR 9 | Claude |
