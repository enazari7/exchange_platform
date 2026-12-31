# Product requirements

Labels: **[C]** confirmed by the Product Owner. **[P]** proposed by the architect. **[D-n]** waits for a decision in the [register](DECISIONS.md).

## 1. Product

An online version of a traditional exchange office. Customers see their price, send a request, pay by bank transfer, and hold the result in a wallet. Staff check every payment and make every payout. **[C]**

| Topic | Requirement | Status |
|---|---|---|
| Model | Centralized. The company sets the price | C |
| Languages, themes | English, Persian (RTL), Turkish. Dark, light, system. Phone, tablet, desktop | C |
| Wallet currencies | IRR shown as toman or rial, USD, EUR, TRY, AED, GBP. Administrators add and activate more | C. IRR in public waits for D-17 |
| Payments | Bank transfers, made and checked by people | C |
| Crypto | Purchase only, sent by staff to the customer's own address | C |
| Custody, trading, P2P | None | C |
| KYC | Manual, provider can be added later | C |
| Price levels | Required in v1 | C |
| Email | Verified before the account works. Reset and security notices from the first release | C |
| Commission | Separate from the rate, by threshold. May be zero. [COMMISSIONS.md](COMMISSIONS.md) | C |
| Price validity | Set by administrators, never fixed in code. An accepted price is kept. [Rules](WORKFLOWS.md#3-price-validity) | C |
| Approval | One authorised person. Second approval can be switched on later | C |
| Support | Floating button with WhatsApp, Telegram, Instagram and other links | C |
| Holding customer money | Built and tested now. Real use waits for legal advice | D-6 |

## 2. Services

| Service | What the customer does | How it completes | First appears |
|---|---|---|---|
| Buy currency | Chooses currency and amount, sees own price, pays by bank transfer, uploads a receipt | Staff see the money in the bank and approve. The wallet is credited once | PR 7 |
| Deposit | The same, without an exchange | The same | PR 7 |
| Convert | Changes one wallet currency into another | Staff approve. Both sides move together | PR 10 |
| Withdraw | Asks for a payout to a verified account | Staff send it by bank and record the reference | PR 10 |
| Buy crypto | Pays by bank transfer or from the wallet, gives an external address | Staff send it outside the platform and record the reference | PR 11 |

Step-by-step flows, states and problem cases: [WORKFLOWS.md](WORKFLOWS.md).

## 3. Customer account

- **Verification:** status, what is missing, reasons for a correction. [KYC.md](KYC.md)
- **Bank accounts:** several per customer, checked separately from identity. [Details](KYC.md#2-customer-bank-accounts)
- **Wallet:** for each currency the available, reserved and total amount, plus money on its way that has not been checked yet. Money on its way is never spendable.
- **Dashboard:** approximate total, wallets, own rates, actions, open requests, recent activity, verification, bank accounts, notifications, receipts, settings, security. No trading charts.

## 4. Prices

- The public page shows the public level. A signed-in customer sees their own.
- One calculation serves the website, requests, Telegram and reports. The browser never sends a price or a level.
- Rates refresh by market hours, and the page shows the last update.
- Every request keeps the source, reference price, time, level, rule version, adjustments, commission, accepted price and deadline. Later changes do not touch it. A new price or amount is a new version that the customer accepts.

Specification: [RATES-AND-TELEGRAM.md](RATES-AND-TELEGRAM.md).

## 5. Administration

The overview is a set of work queues: identity checks, new requests, payment details to send, receipts to check, withdrawals, conversions, crypto to deliver. Beside them: what we owe customers, what our bank accounts hold, rate health, volume and alerts.

A normal administrator manages everything in the [settings list](ADMIN-CONFIGURATION.md#3-screens) with drafts, preview, history and restore. No screen can edit a balance directly, run SQL or scripts, or show a secret. **[C]**

## 6. Reports

By day, week, month or chosen dates, with filters and export. Profit appears only after the owner's formula is approved. [REPORTING.md](REPORTING.md)

## 7. Telegram

| What | When |
|---|---|
| Alerts to a private staff group, with a link to the admin | First release |
| Scheduled and manual rate posts to channels, per level if wanted | PR 12 |
| Approving inside Telegram | Later, after its own security review |
| Customer bot | Future roadmap. A receipt sent there will reach the same request as the website |

## 8. Rules for every financial action

1. The server checks who is asking and what they may do.
2. Doing it twice, from any channel, has no second effect.
3. Exact arithmetic. No floating point.
4. Recorded in the ledger. A mistake is corrected with a new entry, never by editing.
5. Recorded with person, time, channel and reason.
6. Money counts only after a person has seen it in the bank.
7. Refused when a price is too old, a limit is passed or the customer is not eligible.
8. Available money can never go below zero. What a customer owes us is shown as a separate debt.
9. Accepted prices stay within exposure limits set by administrators.

## 9. First release

[What Day 10 contains](DELIVERY-PLAN.md#3-the-first-ten-days). Synthetic data only, behind access control, with a "Sandbox" banner.

## 10. Later

See the [roadmap](ROADMAP.md#3-future).
