# Reports and profit

The report list is **confirmed**.

## 1. Principles

- Reports read the ledger and the saved request data. Nobody types totals.
- Amounts in different currencies are never added together, unless the report says which rate was used and when.
- The same filters give the same numbers on screen and in the export.
- "Day" follows a time zone set by the administrator. The operational result has its own [closing time](TREASURY-AND-PNL.md#8-reports-that-do-not-change-afterwards).

## 2. Reports

| Report | Shows | PR |
|---|---|---|
| Operations | New, waiting, completed, refused, by type and age | 9 |
| Purchases, deposits | Count and volume per currency | 9 |
| What we owe customers | Available, reserved, held for requests, unallocated, refunds payable, per currency. The same lines as in [free stock](WORKFLOWS.md#what-we-can-deliver) | 9 |
| Free stock | Every line of the calculation, per currency | 9 |
| Exposure | Locked amounts against each limit | 9 |
| Customer debts and payout errors | Amount, age, recovered, written off. For payouts: owed, delivered, left the bank, came back. Never subtracted from what we owe | 13. Simple list in 10 |
| Conversions, withdrawals | Count, volume, commission | 13 |
| Crypto deliveries | Coin, network, amount, price, delivery cost, reference | 13 |
| Company accounts | Money in, out and expected balance per account | 13 |
| Bank check | Every outgoing line with its [one explanation](TREASURY-AND-PNL.md#every-outgoing-line-has-one-explanation), lines without one on top. Payouts and recalls from PR 10, all kinds from 10b. Ledger against the bank balance staff enter, with differences | 13 |
| Currency position, open lots | What we hold against what we owe, and what is sold or bought and not yet matched | 13b. Amounts only in 13 |
| Suppliers, own transfers, costs | Open, late, settled | 10b |
| Income sources | Exchange margin, commission, and bank and transfer costs, each on its own | 9 simple, 13 full |
| Commission | Charged, free by threshold, exempt, no rule: count and volume, by service, price level and partner level | 13 |
| Staff activity | Who did what, and when. Manual quotes, waived commissions, requests created and settled by one person | 13 |
| Customer history | Statement for one customer | 13 |
| Operational result | Section 4 | 13b |

**Periods:** today, yesterday, this week, this month, chosen dates. **Filters:** currency, pair, customer, price level, partner levels, commission result, bank account, staff member, type, status.

## 3. Export

CSV and Excel in PR 13, with protection against formulas hidden in text. PDF starts as a print-ready page, which every browser can save as PDF and which keeps Persian text correct. Server-made PDF files come later if they are needed.

Exports with customer data need a separate permission and are recorded.

## 4. Profit and loss

The owner has confirmed the operational model: a sale is compared with the purchase that replaces it, what is still open is carried on, and estimates are never called profit. Everything about it, with worked examples and tests: [TREASURY-AND-PNL.md](TREASURY-AND-PNL.md). Results are in **toman**, with [TRY and USD](TREASURY-AND-PNL.md#the-same-result-in-try-and-usd) beside them at our own buying rate of the day, by default of the Public level (D-27). The formal accounts are a separate matter with [seven points](TREASURY-AND-PNL.md#9-questions-for-the-accountant-d-24) for the accountant (D-24). The screens say "operational result, not the accounts".

What we save from the first request, because it cannot be rebuilt later:

| Data | Saved with |
|---|---|
| Source, reference buy and sell price, time | Rate snapshot |
| Price level, rule version, adjustments | Request |
| [Commission record](COMMISSIONS.md#7-charged-once), also when it is zero | Request |
| Every version of the terms, and which one was final | Request |
| Trade with its legs: side, amount, exact price and base value | Trade |
| Our buying rates for TRY and USD at closing time | Each day, from PR 7 |
| Reference price at the moment of settlement | Settlement |
| What the company paid for the currency or coin | Supplier deal |
| Bank and network costs | Expense, linked to the deal when known |

**Exchange margin** stays a plain number: the customer price minus the reference price, times the amount. It is a source figure, not the operational result.
