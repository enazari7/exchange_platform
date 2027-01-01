# Handoff for the SECOND review (Codex)

> **Done.** Codex reviewed commit `4f996ec` and returned nine findings. [Answer](PHASE-0-SECOND-REMEDIATION.md), [handoff for the delta review](PHASE-0-DELTA-REVIEW-HANDOFF.md). This page shows the state before the corrections.

2027-01-01. One independent review of the whole Phase 0 baseline. Documents and static mockups only: there is no application, no deployment and no application test result.

## 1. What to review

| | Commit | Tree |
|---|---|---|
| Repository, branch, pull request | `enazari7/exchange_platform`, `docs/phase-0`, [PR #1](https://github.com/enazari7/exchange_platform/pull/1) into `main` | |
| Base, `main` | `024db1199d33bd4ec9908d44e61f5abfef0b8626` | `c7156b7fb23393b259ac84d3473c15e979f312cf` |
| **FIRST review passed here**, as reported by the Product Owner | `17a55bfacafc49dca55401da8528dfcf8c216372` | `2994c47709cc06ad4f54825cd68f2cc42e4689d7` |
| Public level confirmed | `a4c25ff3298952b78764a5076fcf850daec967da` | `3f7207739033fb2ef77391c95d1427013a3a9af7` |
| Reporting level setting, PR 7 note | `9a891f023785bc940e6100b1323332af7b42de15` | `899d03c5617e7e1468e4dcde556ddabdd79ee5c4` |
| **Review this:** the commit that contains this page | Written in the description of PR #1, because a commit cannot name itself | Same place |

Check it before you start. The result must equal the description of PR #1:

```bash
git fetch origin docs/phase-0 && git rev-parse FETCH_HEAD 'FETCH_HEAD^{tree}'
```

**Changed after the FIRST review.** Small, but FIRST has not seen it. Please read it with extra care:

```bash
git diff 17a55bfacafc49dca55401da8528dfcf8c216372 FETCH_HEAD
```

1. The price level for TRY and USD in reports is a setting, default Public. Closed reports keep their level and rate.
2. Money on another account no longer releases the first reservation early. This is FIRST's acceptance note for PR 7.
3. This page.

## 2. What we ask

Work by [the review rules](../REVIEW.md): P0 to P4, with file and line, effect, an example that shows the problem, and a direction for the fix. Please end with one verdict: approved, approved with changes, or changes required.

**Do not reopen confirmed decisions** in section 3, unless one breaks the safety of money, people or the law. Then say so as a finding. Do not change files, merge or start building.

| Look hardest at | Question | Read |
|---|---|---|
| Ledger | Can any flow lose, create or double money? Do the lock order and the full-reversal rule hold? | [LEDGER](../LEDGER.md) |
| Several payments | One credit, one commission, no room released too early, no limit avoided | [WORKFLOWS 2](../WORKFLOWS.md#payment-instructions) |
| Late money and recalls | Every order of events has one result | [Times](../WORKFLOWS.md#six-different-times), [recalls](../LEDGER.md#4-when-a-bank-takes-money-back) |
| Payouts | Uncertain money is never sent again blindly | [Attempts](../WORKFLOWS.md#payout-attempts) |
| Result | Trade legs, supplier deals in parts, the three checks, equivalents | [TREASURY-AND-PNL](../TREASURY-AND-PNL.md) |
| Rights | Nobody raises their own rights. One person works alone: what is left uncovered? | [PERMISSIONS](../PERMISSIONS.md), [SECURITY 9](../SECURITY.md#9-one-person-operation) |
| Sign-in | Assisted registration never proves a mailbox. Is the Keycloak test complete? | [NOTIFICATIONS 5](../NOTIFICATIONS.md#5-when-the-email-does-not-arrive) |
| Personal data | Videos, documents, public repository | [KYC](../KYC.md), [COMPLIANCE](../COMPLIANCE.md) |
| Consistency | Do data model, API, tests and plan match the workflows? | [DATABASE](../DATABASE.md), [API](../API.md), [TESTING](../TESTING.md) |

## 3. Confirmed requirements

The full and binding list is the [register](../DECISIONS.md#1-confirmed-by-the-owner). In short:

| Area | Confirmed | Details |
|---|---|---|
| Product | Online exchange office in English, Persian and Turkish. Dark and light. Customers buy, deposit, hold, convert, withdraw. Staff check every payment | [PRD](../PRD.md) |
| Crypto | Customers can buy it, sent to their own address. No custody, no keys, no order book. Selling to us is for later | [WORKFLOWS](../WORKFLOWS.md) |
| Wallets | A wallet is a debt we owe, in a double-entry ledger. Only verified accounts in the customer's own name | [LEDGER](../LEDGER.md) |
| Price validity (D-21) | Set by administrators, never in code. An accepted quote keeps its terms. New terms only with the customer's consent | [WORKFLOWS 3](../WORKFLOWS.md#3-price-validity) |
| Approval (D-23) | One authorised administrator is enough. A second approval can be switched on | [WORKFLOWS 8](../WORKFLOWS.md#8-who-may-do-what) |
| Price levels, commission | Levels are data, not code. Commission is separate, by threshold, can be zero, and can be waived in one case by permission | [COMMISSIONS](../COMMISSIONS.md) |
| Several payments | To authorised accounts only, limits on the total, one credit, one commission | [WORKFLOWS 2](../WORKFLOWS.md#payment-instructions) |
| Manual service | Manual quotes and requests by staff. Only the customer accepts | [OPERATIONS](../OPERATIONS.md) |
| Identity check | Documents, and video with a random text. Not presented as certified liveness detection | [KYC](../KYC.md) |
| Roles | Built by owners, with personal limits, apart from price levels | [PERMISSIONS](../PERMISSIONS.md) |
| Email | Verified before an account works. Staff help never verifies a mailbox | [NOTIFICATIONS](../NOTIFICATIONS.md) |
| Rates | By API, allowed web page or hand, with schedule and fallback. Permission of each source is a gate | [RATES](../RATES-AND-TELEGRAM.md) |
| Telegram | Alerts and channel posts. Never an authority for money. An uncertain post is never repeated by itself | [RATES 8](../RATES-AND-TELEGRAM.md#8-administrator-alerts) |
| Operational result (D-27) | Matching starts at zero, oldest first, open amounts carry over. In toman, with TRY and USD at our buying rate of the reporting level, default Public | [TREASURY-AND-PNL](../TREASURY-AND-PNL.md) |
| Cost | Existing servers and free software first. **No spending is authorised** | [TOKEN-BUDGET](../TOKEN-BUDGET.md) |
| Repository (D-20) | Public during development, private before real customers | [COMPLIANCE 4](../COMPLIANCE.md#4-gates) |
| Outside v1 (D-3) | Iranian IP service | Gate GX |

Our own technical choices, T-1 to T-10, are [listed apart](../DECISIONS.md#2-technical-recommendations). They wait for D-16 and may be questioned freely.

## 4. Not decided, and production gates

| Needed before | Open |
|---|---|
| PR 1 | **D-16** baseline, **D-18** server and daily contact |
| PR 7 | **D-28** cash with customers. Until decided: no |
| Real commission values | **D-26** what a threshold is measured on. A default is set |
| Measuring the budget | **D-25** which Claude plan |
| Iranian sources, IRR in public | **D-17**, gate GR |
| Real customers or money | **D-6** entity and licence, **D-7** customers resident in Iran, **D-8** public Turkish, **D-10** public rate source, **D-11** commercial values, **D-12** duties and second person, **D-15** hosting and outside security test, **D-24** formal accounts, **D-29** receiving accounts |

| Gate | Opens | State |
|---|---|---|
| G1 | Start of building | Closed. Needs D-16 and D-18 |
| G2 | Public pages and channels | Closed |
| G3 | Real personal data, first customer | Closed |
| G4 | Real money | Closed |
| GR, GS | Iranian sources, every other live source | Closed |
| G5 | General launch | Closed |
| GX | Iranian IP work | Closed |

What each gate requires: [COMPLIANCE 4](../COMPLIANCE.md#4-gates). Finished software opens none of them.

## 5. The 22 pull requests

In building order. Source with all columns: [DELIVERY-PLAN](../DELIVERY-PLAN.md#2-pull-requests). Each critical one is reviewed alone.

| PR | Deliverable | Needs | Done when |
|---|---|---|---|
| | **Phase 1a: core, registration to wallet** | | |
| 1 | Project runs. Site and admin in three languages and themes | None | One command starts it from a fresh copy |
| 2 **critical** | Registration, verified email, recovery, security notices, sign-in, staff second factor, permission list, closed by default, starting roles | 1 | Every role is refused what it may not do. A route without a check is closed |
| 4 **critical** | Ledger, wallets, reservations, corrections, entries for debt, refunds and returns, treasury accounts, opening balances | 1 | Random and parallel tests never break the rules |
| 3 **critical** | Settings with preview and history, approval rules (one person by default), publishing as one group, fresh sign-in, audit, currencies, company accounts with fields per country | 2 | Sensitive settings refuse without a fresh sign-in |
| 5 **critical** | Rate source settings with fallback, test, health, publishing by itself or after confirmation, manual rates, price levels, commission, price validity and exposure rules, market hours, preview, public and own rates | 3 | Preview equals result, also at the threshold. No leak of private prices. Changed format leads to fallback, not to a wrong price |
| 6 **critical** | Manual KYC with documents front and back, screening result typed in by the reviewer, customer bank accounts, files | 3 | No document opens outside its case |
| 8 | Customer notifications: events, channels, texts, history. Telegram alerts, site notices, support button | 3 | Every alert type arrives. No private data in it. Security notices cannot be switched off |
| 7 **critical** | Purchase and deposit from request to wallet, with claiming, commission, deadlines, late payment, bank transactions, versions of terms, exposure limits, refund records, several payment instructions, room on receiving accounts, trades with legs, notes | 4, 5, 6 | One credit, even with two approvals at once and two transfers. Money on another account never releases the first reservation early |
| | **Phase 1b: complete first release** | | |
| 3b **critical** | Role editor, personal limits, staff accounts, history, assisted registration if the Keycloak proof succeeds | 3 | Nobody can raise their own rights, also not through the API |
| 7b **critical** | Enquiries: manual quotes, requests created by staff, duplicates | 7, 8 | Nothing binds before the customer accepts |
| 6b **critical** | Video verification: recording, challenge, conversion, review | 6 | Works on a real iPhone and a real Android phone. A used challenge is refused |
| 9 | Automation Center, first reports, sample data, restore test, demonstration | 7, 8, 3b, 6b, 7b | The demonstration in the plan runs without help |
| | **Phase 2: all services** | | |
| 10 **critical** | Conversion, withdrawal, sending refunds, bank recalls, daily comparison | 7 | Uncertain money is never released. No wallet below zero after a recall |
| 11 **critical** | Crypto purchase and delivery, both ways to pay | 10 | Nobody can send twice through the platform |
| 10b **critical** | Treasury: suppliers, supplier deals in parts, outside trades, own transfers, costs | 10 | Every bank line has an explanation |
| 12 | Channel posts, fixed times and repeating windows, per price level, several channels | 5, 8 | Never repeats by itself |
| | **Phase 3: reports and administration** | | |
| 13 **critical** | Full reports, exports, bank check | 11, 10b | Every total equals the ledger. Margin, commission and costs stay apart |
| 14 | Content, translations, branding, returned emails, import and export | 9 | A non-technical person makes ten changes alone |
| 13b **critical** | Matching, open positions, closing a day, operational result with TRY and USD | 13 | The owner's examples give exactly 42,500,000 and 27,500,000 |
| | **Phase 4: complete test system** | | |
| 15 | Full journeys, speed, accessibility, defects | 12, 13b, 14 | All journeys pass in three languages and both themes |
| | **Phase 5: pilot readiness, software part** | | |
| 16 **critical** | Screening, monitoring, retention, malware scan, passkeys, runbooks | 15 | Gate G3 and G4 software points met |
| 17 | Fixes from the outside security test and accountant | 16 | No open critical or high finding |

Expected: first useful sandbox Day 13, first release Day 18, complete test system Day 26, pilot-ready software Day 28. The range is wide, and review waiting is the larger part. Demonstration target Day 10 to 12.

**Acceptance note from FIRST for PR 7:** when a payment arrives on another account, the reservation on the original account stays while a separate payment may still be on its way. [Rule](../WORKFLOWS.md#money-on-an-old-or-another-account), [tests](../TESTING.md).

## 6. What was checked, and what was not

| Checked | Not checked |
|---|---|
| Links, tables and 10 diagrams | Any application code or test. None exists |
| 55 ledger examples balance | Keycloak behaviour for assisted registration. First step of PR 3b |
| Matching, supplier and account-room examples, and random cases, in a small program outside the repository | Real bank, provider and rate source behaviour |
| Mockups at three widths, without overflow | Law and licence. Counsel decides |
| | The corrected rule for money on another account. It is on paper, with tests for PR 7 |
| | Estimates against real work. Phase 0 is the only measured data |

An AI review is not a professional audit. Gate G4 still needs outside security and ledger reviews.

## 7. Afterwards

Findings come back to Claude for correction. Then the Product Owner decides on D-16 and D-18, the merge and the start of PR 1. Until then: no design round, no building, no merge, no deployment, no spending.

Earlier reports: [FIRST review answer](PHASE-0-FIRST-REVIEW-RESPONSE.md), [final refinements](PHASE-0-FINAL-REFINEMENTS.md), [final FIRST delta](PHASE-0-FIRST-DELTA-RESPONSE.md).
