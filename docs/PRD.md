# Product requirements

Labels: **[C]** confirmed by the Product Owner. **[P]** proposed by the architect. **[Open D-n]** waits for a decision in the [register](DECISIONS.md).

## 1. Product

PhoenixExchange is a small, centralized instant exchange that a non-technical administrator can run. Customers see a full price, send a request, and follow it to a receipt. **[C]**

| Topic | Requirement | Status |
|---|---|---|
| Market | International, subject to country and legal eligibility | C |
| Languages | English, Persian (RTL), Turkish | C |
| Themes | Dark and light, manual choice and system default | C |
| Trading | Company sets the price. No P2P, order book or advanced trading | C |
| Rates | Automatic from a reference source, or manual | C |
| Fiat | Manual deposits and withdrawals, internal accounting | C |
| Crypto | Purchase only, delivered by an operator to an external wallet | C |
| Custody | None. No customer crypto balance and no keys | C |
| KYC | Manual at first | C |
| Selling crypto to us | Not in the first release | Open D-19 |
| Stored fiat balances at launch | Built, then switched on after legal advice | Open D-22 |
| Iranian IP service | Outside v1 | C |

## 2. Services

| Service | What the customer does | How it completes | First appears |
|---|---|---|---|
| Buy crypto | Chooses coin, network and amount, enters own wallet address, accepts a quote, pays | Operator sends it externally and records the reference | Phase 1, simulated |
| Exchange fiat | Buys or sells one currency for another | Phase 1: simulated request. Phase 5: immediate, from balance | Phase 1 |
| Deposit fiat | Gets instructions and a reference, sends a bank transfer | Staff match the bank line, a second person approves | Phase 4 |
| Withdraw fiat | Asks for a payout to a verified account in their own name | Two people approve, staff pay, then reconcile | Phase 4 |

## 3. Buying crypto

1. The customer picks the coin, network and amount.
2. They see the rate, fee and exact total, and get a quote with an expiry time.
3. They enter an external address. The system checks its format for that network and warns that mistakes cannot be reversed.
4. They submit. The price, amount, network and address are now locked.
5. Staff confirm the payment. A second person approves the request.
6. One operator claims it, sends the crypto outside the platform, and records the transaction reference.
7. Another person checks the transaction on a public block explorer and closes the request.
8. The customer gets a receipt.

To change an address, the customer cancels and starts again. Nobody, including staff, can edit it. States and safeguards are in [ARCHITECTURE.md](ARCHITECTURE.md#6-requests-and-fulfilment).

## 4. Prices and quotes

- **Indicative rate:** public, for information, on the website and the channel.
- **Quote:** a price for one customer, one operation and one amount, with an expiry. Only a quote can be accepted, and only once.
- If we cannot give a price, we say why and charge nothing. Reasons and codes are in [RATES-AND-TELEGRAM.md](RATES-AND-TELEGRAM.md#5-quotes).

## 5. Verification

A customer has one status: not started, waiting for review, needs correction, approved, rejected or restricted. Each status sets limits. Full specification: [KYC.md](KYC.md).

## 6. Administration

A normal administrator manages currencies, rates, fees, limits, KYC rules, instructions, requests, Telegram, website content, translations, roles, reports and branding in forms with previews. Full specification: [ADMIN-CONFIGURATION.md](ADMIN-CONFIGURATION.md).

No screen can edit a balance, run SQL or scripts, accept a web address for a data source, or show a secret. **[C]**

## 7. Telegram

Alerts to administrators, and scheduled rate posts to channels. Full specification: [RATES-AND-TELEGRAM.md](RATES-AND-TELEGRAM.md).

## 8. Rules for every financial action

1. Authorised by the server.
2. Repeating a request has no second effect.
3. Exact arithmetic. No floating point.
4. Recorded in the ledger once Phase 3 is live. Before that, everything is labelled as a simulation and **no balance is shown**.
5. Audited with person, time and reason.
6. Checked against the bank or the chain when value leaves.
7. Refused when rates are stale, limits are passed or the customer is not eligible.

## 9. First release

The scope for Day 10 is in [DELIVERY-PLAN.md](DELIVERY-PLAN.md#2-what-day-10-contains). It uses synthetic data only and stays behind access control.

## 10. Later

Customer Telegram bot, automated KYC, selling crypto, internal transfers between customers, price alerts, native apps, merchant API, referrals. Custody and automated crypto from Phase 20. P2P and order book are separate decisions.
