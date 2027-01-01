# Decision register

Only the Product Owner can move an item to "Confirmed". Last updated 2027-01-01, after the final product refinements and the decisions on the operational result.

| Kind | Where |
|---|---|
| Confirmed by the owner | Section 1 |
| Our technical recommendations | [Section 2](#2-technical-recommendations) |
| Product decisions still open | Sections 3 and 4 |
| Legal and launch conditions | Section 5 and the [gates](COMPLIANCE.md#4-gates) |

## 1. Confirmed by the owner

### Business
- PhoenixExchange is a **centralized, operator-managed online currency exchange**: a digital version of a traditional exchange office. Phoenix brand. English, Persian (RTL) and Turkish.
- **The principle:** *PhoenixExchange is a human-operated online exchange office supported by configurable automation. Non-technical authorized staff must be able to manage normal business operations, settings, and recoverable operational failures without relying on a developer.*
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
- Telegram: administrator alerts in the first release, scheduled channel posts in the first roadmap, a customer bot later. Direct approval inside Telegram is wanted later, through the same service as the website. Being in the group is not permission.
- **Final refinements of 2027-01-01:**
  - **Video verification** in the browser with a random text, in the first release, without paid face recognition. [KYC](KYC.md#10-video-verification-in-the-browser)
  - **Roles** built by owners from permissions, with personal limits. Price levels stay apart. [PERMISSIONS](PERMISSIONS.md)
  - **Customer notifications** set by staff for each event and channel. Staff can help with registration. Only real proof verifies a mailbox. [NOTIFICATIONS](NOTIFICATIONS.md)
  - **Several payment instructions** for one request, to authorised accounts only, never to avoid a limit. [WORKFLOWS](WORKFLOWS.md#payment-instructions)
  - **Rate sources by API or public web page** are approved as methods. Permission of each operator stays a gate. [RATE-SOURCES](RATE-SOURCES.md#permission-for-web-pages)
  - **No offer on an expired price, but the office stays open:** manual quotes, requests created by staff, Automation Center. Only the customer accepts. [OPERATIONS](OPERATIONS.md)
  - **Commission** can be waived or reduced in one case, by permission. [COMMISSIONS](COMMISSIONS.md#one-case-only)
  - **Telegram posts** at fixed times or repeating in a window. [RATES](RATES-AND-TELEGRAM.md#post-schedules)
  - **Operational profit** compares a sale with the purchase that replaces it. Open amounts are carried on, never counted. [TREASURY](TREASURY-AND-PNL.md)
- **Operational result, decided on 2027-01-01:**
  - **Matching starts at zero.** Existing money and stock are recorded and reconciled, but never become an invented purchase. [Rule](TREASURY-AND-PNL.md#opening-balances-and-matching)
  - **No configurable matching order.** Fixed by time, nobody chooses pairs, and open amounts carry over days and months.
  - **D-27, approved:** results in toman, stored in rial. Each daily report also shows TRY and USD at our buying rate of that day, saved at closing. The rate is that of the **Public** price level by default. Staff with the permission can choose another level. Closed reports never change. A missing rate never blocks the toman report. [Rule](TREASURY-AND-PNL.md#the-same-result-in-try-and-usd)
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

## 2. Technical recommendations

Ours, not the owner's. They become part of the baseline with D-16.

| ID | Recommendation | Instead of | Main reason | Main risk |
|---|---|---|---|---|
| T-1 | Keep Keycloak for identity only. Business rights in our database | Rights in both | One list, one history, same transaction | We write the role editor |
| T-2 | `@nestjs/authorization` with our own tables | CASL, Casbin, Cerbos | Official, closed by default, we need no rules by record field | Released in December 2026. [Fallback ready](PERMISSIONS.md#7-tools-compared) |
| T-3 | Keep shadcn-admin-kit | Another kit | No serious problem found. It has access checks | Young. Persian layout is tested in PR 2 |
| T-4 | Browser functions for recording, no library. FFmpeg in a closed container | RecordRTC, Uppy, fluent-ffmpeg | [Old or not needed](KYC.md#recording) | Must be tested on real phones |
| T-5 | First in, first out by time as a fixed technical default, with base value for other pairs | Average price, free choice | [Explainable, cannot be steered](TREASURY-AND-PNL.md#why-first-in-first-out) | Accountant may want another method for the accounts |
| T-6 | One "enquiry" for manual quotes and staff-created requests | Two separate features | One queue, same protections, less code | |
| T-7 | One deadline, price and commission per request, also with several payments | Separate price for each part | No double credit or commission | One late part makes the whole late. Keeping the old price stays possible |
| T-8 | Staff choose from finished source readers. No typed addresses or patterns | Free page patterns | Wrong numbers and attacks | A changed page needs a developer, meanwhile fallback or manual |
| T-9 | New work in own pull requests 3b, 6b, 7b, 10b, 13b | Larger existing ones | Small reviews, old numbers stay valid | Longer calendar |
| T-10 | Useful core first (PR 1 to 8), then the rest of the first release | Everything at once | You can try it five days earlier | |

## 3. Needed before implementation starts

| ID | Question | Recommendation | If you choose otherwise |
|---|---|---|---|
| D-16 | Approve this baseline and its component list? | Yes, with [section 2](#2-technical-recommendations). [Components](PLATFORM-EVALUATION.md#1-build-or-reuse-by-module) | Name the part to change |
| D-18 | Which server hosts the test system, and who is available each day to pass work between reviewers? | One server, about 4 cores, 8 GB of memory, 80 GB of disk, and a small second one for backups. One named person, daily | Each day a review waits moves the end by up to a day |

## 4. Needed before a feature is switched on

| ID | Question | Needed for | Recommendation |
|---|---|---|---|
| D-17 | May we use Iranian rate sources and identity providers, and offer rial or toman wallets? | Any live connection to them, and IRR in public | Written opinion from sanctions counsel first. Build and test with synthetic data meanwhile. [Evidence](RATE-SOURCES.md) |
| D-24 | How are the **formal accounts** kept? [Seven points](TREASURY-AND-PNL.md#9-questions-for-the-accountant-d-24) for the accountant | Real operation, and calling anything "accounting profit". **Not** needed to build the operational result | Ask the accountant before the pilot |
| D-28 | May customers pay or receive **cash** in the office? | Cash in customer requests | **No** in v1. Cashbox only for the company itself. Yes would need other rules for proof, limits and licence |
| D-26 | What is each commission threshold measured on? | Real commission values | The currency the customer buys, gives, deposits or withdraws. [Table](COMMISSIONS.md#3-what-is-measured-by-service). Used as the default until you say otherwise. [Why it matters](COMMISSIONS.md#both-sides-have-a-rule) |
| D-25 | Which Claude plan is used? | Measuring against the token budget | **No API spending, paid service or plan upgrade is authorised.** Tell us the plan and the usage page before and after PR 1. [Details](TOKEN-BUDGET.md#6-subscription-or-api) |

## 5. Needed before real customers or money

| ID | Question | Recommendation |
|---|---|---|
| D-6 | Legal entity, first market, licence, and the rules for holding customer money | Start with counsel **now**. This is the longest lead time in the project |
| D-7 | Written policy on customers resident in Iran | None accepted, with proof of address, unless counsel sets another control |
| D-8 | When may Turkish be public? | Built now, published after counsel clears it |
| D-10 | Which rate source is used in public | Staff-entered rates until a source gives written permission |
| D-11 | Real margins, commissions and thresholds, exposure and payout limits, transit period, coins, and how much currency to hold | Owner's commercial choice. Test values ship with the system |
| D-12 | Who holds which duty, and does the licence or bank demand two people for some actions? | Ask counsel and the bank. We recommend switching on second approval for large payouts, company accounts and ledger corrections before the pilot. [Reasons](SECURITY.md#9-one-person-operation) |
| D-29 | Are all receiving accounts in the **company's name**? If not: who holds them, and under which written agreement? | Company name only, until counsel approves others. The platform can store both, but an account without evidence cannot be used |
| D-15 | Production hosting, domain, scope of the outside security test | After D-6. Ask for quotes against a written scope |

## 6. Withdrawn or superseded

- "No balances in the first release" (revision 2). The ledger moves into the first release, because every flow depends on it.
- The 32-pull-request plan and its person-day estimates. It became 17, and with the final refinements 22.
- Fixed price holds of 60 seconds or 60 minutes, and locking the price only when payment details are sent. Replaced by D-21: configurable, locked at acceptance.
- Required second approval, for every request or above a limit. Replaced by D-23. The mechanism stays, switched off.
- Making the repository private now. See D-20.
- "No automatic reading of web pages" and "quotes refused, try again later" (until 2027-01-01). Replaced: page readers are allowed where the operator agrees, and customers can ask for a manual price.
- Fixed staff groups until PR 14, one company account per request, "no formula is assumed". Replaced by the final refinements.
- Opening stock as a first purchase with a cost price, and staff marking an email as verified after an identity check. Replaced on 2027-01-01.
- Earlier removals stand: Redis, BullMQ, WebSocket, a CMS, custody and chain vendors, paid KYC and rate defaults, managed hosting, and the $40,000 to $125,000 audit estimate.
