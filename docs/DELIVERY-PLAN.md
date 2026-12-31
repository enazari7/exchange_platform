# Delivery plan

All figures are planning estimates with no delivery history behind them. They are recalculated from evidence after the first release.

## 1. Can it be done in ten days?

**A useful, demonstrable release: yes, if critical reviews happen the same day. The full suggested list, at full depth: probably day 12.**

| | Calendar days from authorisation |
|---|---|
| Everything goes well | 9 |
| Likely, all must-have and should-have items | 12 |
| Reviews take two working days each | about 20 |

Why the full list does not fit safely:

- Six pull requests must follow one another. **Each day a critical review waits moves the end by up to a day.** Writing the code is not the limit: we estimate 15 to 25 hours of active agent time in total, including test runs.
- The complete no-code admin is about 20 person-days by itself. Day 10 has the mechanism and the most important screens.
- A ledger needs its own careful review. Rushing it would put the most dangerous code in the least reviewed release. **So Day 10 has no balances**, and nothing on screen pretends otherwise.

The clock starts when D-16 to D-18 are answered, not before.

## 2. What Day 10 contains

| Must have | Should have, first to be cut | Built later | Needs outside approval |
|---|---|---|---|
| Runs from a fresh copy with one command | 1. Website content editor (otherwise seeded text) | Ledger and balances | Real money (G4) |
| Home page, dark and light, three languages, mobile | 2. KYC rule editor (otherwise one fixed rule set) | Real deposits and withdrawals | Real identity data (G3) |
| Registration, sign-in, staff second factor | 3. Several channels and times (otherwise one each) | Custom roles, branding, translation editor | Public site or public channel (G2) |
| Customer dashboard: status, requests, rates | 4. Fiat exchange requests (otherwise crypto purchase only) | Reports and export | CoinMarketCap in public |
| Separate admin with fixed roles | | Automated KYC | Any paid service |
| Drafts, second approval, history, restore, audit | | Customer Telegram bot | Turkish in public (D-8) |
| Pairs, automatic and manual rates, margins, preview | | Selling crypto (D-19) | |
| Admin alerts in Telegram | | | |
| Scheduled post to a sandbox channel | | | |
| Manual KYC with synthetic documents | | | |
| Crypto purchase request, start to finish, **simulated** | | | |

**Never cut to save time:** access control, second approval, audit, exact arithmetic, stale-rate refusal, the uncertain state, duplicate protection.

**Always off in this release:** real payments, real wallet addresses, real documents, public access, search engines. A "Sandbox" banner is on every page, and the crypto address field accepts only test addresses.

## 3. Day by day

Every pull request also includes tests, three languages, both themes, its alerts and its documentation. **Bold** items are on the critical path.

| Day | Result | Work | Reuse | Tests | Review | Needs |
|---|---|---|---|---|---|---|
| 1 | **Project runs, CI is green** | **PR 1 Foundation:** repository, Compose, database, API and worker, health, logs, outbox. Start PR 2 | NestJS, Next.js, pg-boss | Fresh start, migrations from empty | PR 1 the same day | D-16 to D-18 |
| 2 | Site and admin shells in both themes and three languages | PR 2 Design system. **PR 3 Identity starts** | shadcn/ui, shadcn-admin, next-intl, next-themes, Vazirmatn | Contrast, RTL screenshots, keyboard | PR 2 | PR 1 |
| 3 | **Sign-in works. Admin is locked** | **PR 3 Identity and permissions:** two realms, sessions, second factor, fixed roles | Keycloak | Denied access for every role, other customer's data, forged request | **PR 3, both reviewers** | PR 1 |
| 4 | **Nothing can be changed without control.** First alerts arrive | **PR 4 Configuration, approvals, audit, pause.** PR 5 Telegram alerts | React Hook Form, Zod, grammY | Own change cannot be approved. Restore. Fake server: 429, timeout, repeat | **PR 4, both.** PR 5 | PR 3 |
| 5 | **Rates are calculated correctly** | **PR 6 Rate engine:** sources, checks, calculation, snapshots | Exact decimal library, Frankfurter | Worked example, random values, stale, conflict, failure | PR 5 closes | PR 4 |
| 6 | **Admin sets a rate and sees it on the website** | **PR 6** pair screen, manual rate, website rates. PR 7 KYC starts | Pair screen from the concept | Preview equals result. Buy below sell | **PR 6, both** | PR 5 for alerts |
| 7 | KYC and channel work. **Scope check** | PR 7 Manual KYC. PR 8 Channel posts. **PR 9 Requests starts** | sharp, pg-boss schedules | Hostile files, document access, clock change, unconfirmed post | PR 7 both. PR 8 | PR 4, PR 6 |
| 8 | **Customer gets a quote and sends a request** | **PR 9 Quotes and requests** | Receipt pattern | Expired, used, moved, paused, double click | | PR 6. PR 7 for status |
| 9 | **Operator completes a simulated request. Features frozen** | **PR 9** claim, record, uncertain, complete. PR 10 Content and FAQ | Approval screen pattern | Two operators at once, crash after claim, changed terms | **PR 9, both.** PR 10 | PR 8 |
| 10 | **Demonstration on staging** | **PR 11 Hardening:** full journey tests, restore test, demo data, setup guide, admin guide | Playwright | Full run in three languages and both themes, dependency and secret scan | **PR 11, owner demo** | All |

**Critical path:** PR 1, 3, 4, 6, 9, 11. PRs 2, 5, 7, 8 and 10 run beside it.

**Scope check on Day 7:** if PR 6 is not merged, cut the should-have items in the order listed. We tell you that day, not on Day 10.

**What can run in parallel:** 2 with 3, 5 with 4, 7 with 6, 8 and 10 with 9. Only one open pull request may change shared tables, permissions or the configuration mechanism.

### Demonstration script
1. A new customer registers in Persian, on a phone, and submits sample documents.
2. An alert arrives in Telegram. A reviewer asks for a correction, then approves.
3. An administrator changes the USDT/TRY margin. A second one approves. The website changes.
4. The scheduled post shows the same rate and number.
5. The customer gets a quote and sends a purchase request.
6. Staff confirm the simulated payment, approve, claim and mark it uncertain. Resending is blocked. A second person resolves it.
7. The rate source is switched off. The website, channel and quotes all stop, and an alert arrives.

## 4. After Day 10

| Phase | Result | PRs | Person-days: optimistic | Likely | Conservative | Likely finish, week |
|---|---|---|---|---|---|---|
| 1 First release | As above | 11 | 26 | 42 | 66 | 2 |
| 2 Evidence and fixes | Fix demo findings. Measure speed and re-estimate | 2 | 3 | 5 | 8 | 3 |
| 3 Ledger | Accounts, holds, balances, integrity checks | 3 | 14 | 22 | 36 | 5 |
| 4 Manual fiat | Deposits, withdrawals, bank reconciliation | 3 | 12 | 20 | 32 | 7 |
| 5 Exchange on the ledger | Immediate fiat exchange. Crypto purchase paid from balance | 2 | 8 | 13 | 21 | 8.5 |
| 6 Complete admin | Remaining screens in [ADMIN-CONFIGURATION](ADMIN-CONFIGURATION.md#3-screens) | 4 | 12 | 20 | 32 | 9 |
| 7 Compliance operations | Screening, monitoring, retention, reports, support | 4 | 14 | 23 | 38 | 11 |
| 8 Ready for a pilot | Independent review, fixes, recovery drill, runbooks | 3 | 12 | 20 | 34 | 17 |
| **Total** | | **32** | **101** | **165** | **267** | |

**Range for a feature-complete staging system:** 6, 11 or 21 weeks. **For pilot-ready:** 9, 17 or 31 weeks. Suggested commitment, with a quarter added to the likely case: **14 and 21 weeks**. Phase 6 runs beside phases 4 and 5. Phase 8 is mostly waiting for outside people.

**Real money** follows the legal track, which may take longer than all of this.

Phases 9 and later are in [ROADMAP.md](ROADMAP.md).

### What a person-day includes
Person-days measure size as if experienced engineers did the work. Planning split: 45% building, 20% testing, 15% review, 20% rework. The earlier plan did not show rework. If the first release needs more than 20%, later phases grow in proportion.

**Compared with the earlier plan:** 32 pull requests instead of 64, and 165 likely person-days instead of 228. Most of the saving is the removed custody phase.

## 5. Review

| Type | Pull requests | Rule |
|---|---|---|
| Critical: sign-in, configuration approval, money, requests, personal documents, ledger, fiat, production | 3, 4, 6, 7, 9 and later ones like them | Alone. Both reviewers, then owner |
| Ordinary: design, alerts, channel, content | 2, 5, 8, 10 | Grouped by topic. Same day where possible |

Each pull request says what to look at first, how it was tested and how to undo it. Target: first answer within the same day. If a critical review waits more than one working day, the plan is recalculated and you are told.

## 6. Costs

Prices were checked on 2026-12-31 unless marked as an assumption.

### Existing infrastructure
$0 extra, if the servers have room (D-18). Not free in reality: someone must patch them, watch disk space and test backups.

### Development and sandbox, a month

| Item | Cost |
|---|---|
| Rates: Frankfurter, CoinMarketCap free tier, mocks | $0 |
| Telegram, fake server in tests | $0 |
| Email caught inside the sandbox | $0 |
| Domain, if a new one is wanted | About $1 to $2 (assumption) |
| **Total** | **$0 to $2.** Within the $0 to $10 target |

Continuous integration runs on GitHub. Private repositories have a monthly allowance of free minutes. Check the account's plan when acting on D-20.

### First limited commercial operation, a month

| Item | Lowest | With paid options |
|---|---|---|
| Fiat rates | $0 | $0 |
| Crypto rates | $0, staff-entered | $35 CoinGecko |
| Email | $0, [Brevo 300 a day](https://help.brevo.com/hc/en-us/articles/208580669) | A few dollars, [Amazon SES](https://aws.amazon.com/ses/pricing/) |
| Off-site backup storage | $0 on own second server | About $5 (assumption) |
| **Fixed total** | **$0** | **About $40 to $45** |

### Depends on use

| Item | Price |
|---|---|
| Sanctions screening of a person | $0.20 [Didit](https://didit.me/pricing/) |
| Optional full automated check | $0.33 Didit |
| Bank and network fees | Unknown until bank and venue are chosen |
| Staff time | Probably the largest cost. Every request needs up to three people |

Example: 100 new customers a month with screening and an automated check cost about $53, before the free credit.

### Optional later
Error tracking on our own server ($0, about 512 MB of memory), Sumsub or Veriff ($49 a month and up), paid address-risk screening (quote needed), managed database, custody (Phase 20 or later).

### Legal, compliance and audit

**We do not give a number, because there is no scope yet.** The earlier $40,000 to $125,000 is withdrawn: it assumed custody systems that no longer exist and used general price ranges.

| Need | What decides the price | Next step |
|---|---|---|
| Legal opinion on entity, market, licence, sanctions | Country and services | Ask two or three firms for a fixed price |
| Licence fees and capital | Country. Can exceed every other cost here | Part of that opinion |
| Security test of website, API and admin | Number of screens and roles | Write the scope after Phase 5. Get three quotes |
| Ledger review by an accountant and an engineer | About ten posting rules | Quote after Phase 3 |

**Also outside this budget:** the currency and crypto you must hold to serve customers.

## 7. Risk register

| # | Risk | Chance | Effect | Response | Owner |
|---|---|---|---|---|---|
| 1 | Exchanging crypto or holding balances needs a licence we do not have | High | No launch | Start D-6 now. Launch without stored balances (D-22) | Product Owner |
| 2 | Dealing with a sanctioned party, a rial service or an Iran-resident customer | High without policy | Loss of banks, personal exposure | D-7, D-17, counsel | Product Owner |
| 3 | Operator sends crypto twice or to the wrong place | Medium | Direct loss | Claim, lock, uncertain state, second approval in the external wallet, daily check | Operations |
| 4 | Company wallet keys lost or stolen | Medium | Direct loss | Written custody rule, small stock, approvals on the wallet | Product Owner |
| 5 | Fake identity documents pass manual review | High | Fraud, compliance failure | Low limits, video call, automated second opinion | Compliance |
| 6 | Price moves while a transfer is on its way | High | Loss on each trade | Payment window, tolerance, margins (D-21) | Finance |
| 7 | Rate provider refuses or changes terms | Medium | No automatic crypto rate | Manual rate always works. Two adapters | Claude |
| 8 | Reviews wait | High | Day 10 slips day by day | Agreed days, daily slot, scope check on Day 7 | Product Manager |
| 9 | Own servers fail or lack capacity | Medium | Downtime, data loss | Second server, restore test, capacity check on Day 1 | Product Owner |
| 10 | Keycloak or Next.js flaw | High over a year | Account takeover | Named person, patches within days | Claude proposes, owner applies |
| 11 | Administrator error in a form | High | Wrong prices | Preview, limits, second approval, restore, pause | Administrator |
| 12 | Demo mistaken for a working exchange | Medium | Legal and trust damage | Access control, banner, no balances | Product Owner |
| 13 | Nobody available as second person | Medium | Work stops | Three authorised people (D-12) | Product Owner |
| 14 | Ledger defect | Low | Loss | Separate phase, random tests, outside review | Claude |
