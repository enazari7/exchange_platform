# Reports and profit

The report list is **confirmed**. The profit formula is open (D-24) and must come from the Product Owner.

## 1. Principles

- Reports read the ledger and the saved request data. Nobody types totals.
- Amounts in different currencies are never added together, unless the report says which rate was used and when.
- The same filters give the same numbers on screen and in the export.
- "Day" follows a time zone set by the administrator.

## 2. Reports

| Report | Shows | PR |
|---|---|---|
| Operations | New, waiting, completed, refused, by type and age | 9 |
| Purchases, deposits | Count and volume per currency | 9 |
| What we owe customers | Available and reserved per currency | 9 |
| Conversions, withdrawals | Count, volume, fees | 13 |
| Crypto deliveries | Coin, network, amount, price, delivery cost, reference | 13 |
| Company accounts | Money in, out and expected balance per account | 13 |
| Bank check | Ledger against the bank balance staff enter, with differences | 13 |
| Currency position | What we hold against what we owe, per currency | 13 |
| Fees and expenses | Fees earned, bank and delivery costs entered by staff | 13 |
| Staff activity | Who did what, and when | 13 |
| Customer history | Statement for one customer | 13 |
| Profit | Section 4 | After D-24 |

**Periods:** today, yesterday, this week, this month, chosen dates. **Filters:** currency, pair, customer, price level, bank account, staff member, type, status.

## 3. Export

CSV and Excel in PR 13, with protection against formulas hidden in text. PDF starts as a print-ready page, which every browser can save as PDF and which keeps Persian text correct. Server-made PDF files come later if they are needed.

Exports with customer data need a separate permission and are recorded.

## 4. Profit and loss

**No formula is assumed.** The profit screen says that it is not available yet.

What we save from the first request, because it cannot be rebuilt later:

| Data | Saved with |
|---|---|
| Source, reference buy and sell price, time | Rate snapshot |
| Price level, rule version, adjustments, fees | Request |
| Price at submission, final price, settlement price | Request |
| Reference price at the moment of settlement | Settlement |
| What the company paid for the currency or coin, when staff enter it | Position record |
| Bank and network costs | Expense linked to the request |

When the formula arrives it becomes a **versioned calculation**. Each result stores the version used, so a changed formula never rewrites an old report silently.

Reports keep these four apart: **realised** result from completed deals, **unrealised** change in value of what we hold, **fees**, and **expenses**. Unrealised values are never shown as profit.

### Questions for the owner
1. How do we value what we hold: average cost, first in first out, or another rule?
2. Which currency is the reporting currency?
3. Is the difference between reference price and customer price income at once, or only when we buy the currency back?
4. Which costs belong to a deal, and which to the month?

An accountant should confirm the answers.
