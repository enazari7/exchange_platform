# Decision register

Only the Product Owner can move an item to "Confirmed". Last updated 2026-12-31, after the final consolidated requirements and the operational refinements of the same day.

## 1. Confirmed by the owner

### Business
- PhoenixExchange is a **centralized, operator-managed online currency exchange**: a digital version of a traditional exchange office. Phoenix brand. English, Persian (RTL) and Turkish.
- **In v1:** registration, manual KYC, verified customer bank accounts, wallets in several currencies, live and manual rates, price levels, currency purchase, deposit, conversion and withdrawal, crypto purchase with delivery to the customer's own wallet, admin queues, Telegram alerts, reports, settings without code.
- **Not in v1:** P2P, order book, automated trading, crypto custody, customer crypto balances, blockchain infrastructure, automated bank payments, crypto sales by customers.
- Every payment in or out is made and checked by a person. A receipt picture is not proof of payment.
- Customers have **fiat wallets**. A wallet is a debt we owe the customer, kept in a double-entry ledger.
- Company bank accounts and price levels are managed in the admin. Price levels are required in v1, and their names are never fixed in code.
- Customers may only fund from, and withdraw to, a verified account in their own name.
- **D-23, approval:** one authorised administrator may process and approve ordinary requests. No second administrator is needed in the first operating model. Claiming, locks, fresh sign-in, single payout and full history protect the money instead. A second approval can be switched on per action later. [Rules](WORKFLOWS.md#8-who-may-do-what)
- **D-21, price validity:** no fixed duration. Administrators set quote validity and payment deadlines by customer, level, pair, service, amount and market condition. An accepted quote keeps its price, commission, rule version and deadline. A late payment is repriced only if the customer accepts. [Rules](WORKFLOWS.md#3-price-validity)
- **Commission** is separate from the exchange margin, set by threshold rules, and may be zero. [COMMISSIONS.md](COMMISSIONS.md)
- **Rates** refresh on a schedule by market hours, first 10 or 15 minutes when open and 60 minutes when closed.
- **Email** must be verified before an account works. Resend is the preferred provider. A second factor is required for staff and optional for customers at first.
- A floating **support and social button** ships in the first release. No live chat system.
- The profit formula comes from the owner. Until then nothing is shown as profit.
- Telegram: administrator alerts in the first release, scheduled channel posts in the first roadmap, a customer bot later. Direct approval inside Telegram is wanted later, through the same service as the website. Being in the group is not permission.
- **D-3:** the Iranian IP service stays outside v1 (gate GX).

### Delivery
- Existing servers, open source and free services first. Development target $0 to $10 a month. No purchase without approval.
- **D-20:** the repository stays **public** during development. Making it private is a required step before real customers ([gate G3](COMPLIANCE.md#4-gates)). Copies made before that cannot be recalled, so no secret, customer data, bank detail or server detail is ever committed.
- Claude builds, reviews and tests. ChatGPT reviews first, Codex second. The owner approves merges and production.
- Low-risk work is grouped. Money, sign-in, permissions and settlement keep their own reviews.

### Earlier questions now closed

| ID | Outcome |
|---|---|
| D-1, D-2, D-4, D-5, D-9, D-13, D-14 | Settled by the first directive. Details in revision 2, commit `eccea98` |
| D-19 Selling crypto to us | **Closed.** Future roadmap |
| D-22 Start without stored balances | **Closed.** Wallets are the centre of v1. What the law requires for holding customer money is now part of D-6 |

## 2. Needed before implementation starts

| ID | Question | Recommendation | If you choose otherwise |
|---|---|---|---|
| D-16 | Approve this baseline and its component list? | Yes. [Components](PLATFORM-EVALUATION.md#1-build-or-reuse-by-module) | Name the part to change |
| D-18 | Which server hosts the test system, and who is available each day to pass work between reviewers? | One server, about 4 cores, 8 GB of memory, 80 GB of disk, and a small second one for backups. One named person, daily | Each day a review waits moves the end by up to a day |

## 3. Needed before a feature is switched on

| ID | Question | Needed for | Recommendation |
|---|---|---|---|
| D-17 | May we use Iranian rate sources and identity providers, and offer rial or toman wallets? | Any live connection to them, and IRR in public | Written opinion from sanctions counsel first. Build and test with synthetic data meanwhile. [Evidence](RATE-SOURCES.md) |
| D-24 | What is the profit formula? | The profit report | You supply it. All source data is saved from the first day. [Details](REPORTING.md#4-profit-and-loss) |
| D-26 | What is each commission threshold measured on? | Real commission values | The currency the customer buys, gives, deposits or withdraws. [Table](COMMISSIONS.md#3-what-is-measured-by-service). Used as the default until you say otherwise. [Why it matters](COMMISSIONS.md#both-sides-have-a-rule) |
| D-25 | Which Claude plan is used, and what is the spending limit? | Measuring against the token budget | Tell us the plan and the usage page before and after PR 1. [Details](TOKEN-BUDGET.md#6-subscription-or-api) |

## 4. Needed before real customers or money

| ID | Question | Recommendation |
|---|---|---|
| D-6 | Legal entity, first market, licence, and the rules for holding customer money | Start with counsel **now**. This is the longest lead time in the project |
| D-7 | Written policy on customers resident in Iran | None accepted, with proof of address, unless counsel sets another control |
| D-8 | When may Turkish be public? | Built now, published after counsel clears it |
| D-10 | Which rate source is used in public | Staff-entered rates until a source gives written permission |
| D-11 | Real margins, commissions and thresholds, exposure and payout limits, transit period, coins, and how much currency to hold | Owner's commercial choice. Test values ship with the system |
| D-12 | Who holds which duty, and does the licence or bank demand two people for some actions? | Ask counsel and the bank. We recommend switching on second approval for large payouts, company accounts and ledger corrections before the pilot. [Reasons](SECURITY.md#9-one-person-operation) |
| D-15 | Production hosting, domain, scope of the outside security test | After D-6. Ask for quotes against a written scope |

## 5. Withdrawn or superseded

- "No balances in the first release" (revision 2). The ledger moves into the first release, because every flow depends on it.
- The 32-pull-request plan and its person-day estimates. The plan is now 17.
- Fixed price holds of 60 seconds or 60 minutes, and locking the price only when payment details are sent. Replaced by D-21: configurable, locked at acceptance.
- Required second approval, for every request or above a limit. Replaced by D-23. The mechanism stays, switched off.
- Making the repository private now. See D-20.
- Earlier removals stand: Redis, BullMQ, WebSocket, a CMS, custody and chain vendors, paid KYC and rate defaults, managed hosting, and the $40,000 to $125,000 audit estimate.
