# Treasury and profit

How the company's own money, stock and profit are recorded. The model in sections 2 and 3 is **confirmed** by the owner through worked examples. First in, first out is **recommended**. Section 9 lists what an accountant must confirm (D-24).

Examples use toman for Iranian money, as the owner does. The ledger stores rial: one toman is ten rial. All figures are samples.

## 1. Six different numbers

They are never mixed, and each has its own label on screen.

| # | Number | What it means | May be called profit? |
|---|---|---|---|
| 1 | **Matched result** | We sold and bought back the same amount. The difference is earned | Yes: "operational profit, matched" |
| 2 | **Open position** | Sold and not yet bought back, or bought and not yet sold | No. It is an amount with a price |
| 3 | **Indicative value** | What the open position would bring at today's reference price | **No.** Labelled "estimate, not earned" |
| 4 | **Accounting profit** | The accountant's result under the chosen accounting rules | Only after the accountant approves the policy |
| 5 | **Commission** | Separate charges to customers | Income, its own line |
| 6 | **Costs and net result** | Bank, network and other costs. Net = 1 + 5 − costs | "Operational net result" |

**Number 1 and number 4 are not the same.** Number 1 compares a sale with the purchase that replaces it. Accounting usually values foreign money at the rate on the closing date and may treat an open sale differently. The two can differ for months. The platform shows both, never one as the other.

## 2. How matching works

Each currency has one line of open lots, ordered by time. All open lots are on the same side: either we sold more than we bought, or the reverse.

1. Every trade is a lot: side, amount, price, time.
2. A new trade is matched with open lots of the **other** side, oldest first.
3. Result of each match = matched amount × (selling price − buying price). It does not matter which came first.
4. What is left of the new trade becomes an open lot with its own price.
5. Open lots stay open over days, months and years. **They are never counted as profit or loss until they are matched.**
6. A match belongs to the day of the later trade.

### Worked example 1, from the owner

| Day | Trade | Matched | Result | Open afterwards |
|---|---|---|---|---|
| 1 | Sell 500,000 TRY at 5,650 | | | Sold 500,000 at 5,650 |
| 1 | Buy 350,000 TRY at 5,550 | 350,000 × 100 | **+35,000,000** | Sold 150,000 at 5,650 |
| 2, case A | Buy 150,000 TRY at 5,600 | 150,000 × 50 | +7,500,000 | None |
| 2, case B | Buy 150,000 TRY at 5,700 | 150,000 × −50 | −7,500,000 | None |

| | Case A | Case B |
|---|---|---|
| Day 1 | 35,000,000 | 35,000,000 |
| Day 2 | 7,500,000 | −7,500,000 |
| **Total before costs** | **42,500,000** | **27,500,000** |

### Worked example 2: stock first, several lots, over a month end

| Date | Trade | Matched with | Result | Open afterwards |
|---|---|---|---|---|
| 29 Nov | Opening stock 100,000 TRY, recorded cost 5,500 | | | Bought 100,000 at 5,500 |
| 29 Nov | Sell 250,000 at 5,650 | 100,000 at 5,500 | +15,000,000 | Sold 150,000 at 5,650 |
| 30 Nov | Buy 80,000 at 5,600 | 80,000 at 5,650 | +4,000,000 | Sold 70,000 at 5,650 |
| 2 Dec | Buy 100,000 at 5,580 | 70,000 at 5,650 | +4,900,000 | Bought 30,000 at 5,580 |

November shows 19,000,000, December 4,900,000. The open 70,000 passes from one month to the next with its price.

### Why first in, first out

Three sales and purchases: sell 100 at 5,650, sell 100 at 5,700, then buy 100 at 5,600.

| Method | Result now | Still open | Comment |
|---|---|---|---|
| **First in, first out** | 5,000 | 100 at 5,700 | **Recommended.** Easy to explain and check line by line. Nobody can choose the result |
| Average price | 7,500 | 100 at 5,675 | Smooth, but no single trade explains a result |
| Last in, first out | 10,000 | 100 at 5,650 | Old lots can stay open for years |
| Chosen by staff | Any | Any | The result can be steered. **Refused** |

Over time all methods reach the same total. They only differ in **when** a result appears. The owner's example gives the same numbers with the first two.

## 3. What is a trade

| Event | Trade? | Price |
|---|---|---|
| Customer purchase settled, conversion approved, crypto delivered | **Yes**, when the ledger posts it | Exactly the accepted price |
| Accepted but not paid | No. Shown as "promised" beside the open position | |
| Purchase from or sale to a supplier | **Yes**, when agreed | The agreed price |
| Trade outside the platform, entered by staff | **Yes** | As on the evidence |
| Opening stock | **Yes**, as a purchase | Recorded cost |
| Recall that undoes a purchase | **Yes**, the opposite of the original at the original price. It first closes what is still open of that same sale, with result zero | Original price |
| Recovery at today's price ([case C](LEDGER.md#c-the-money-was-converted-afterwards)) | **Yes**, a purchase | Today's price |
| Deposit, withdrawal, refund, moving money between our own accounts | **No** | |
| Commission, bank and network costs | **No**. Own lines | |

### Different currencies and pairs

Profit is measured in one **base currency**. The owner's examples use toman, so toman is the first value (D-27).

- **The base currency is in the pair:** the exact price is used.
- **It is not,** for example a customer buys USD with TRY: this is a sale of USD **and** a purchase of TRY. Both get the same base value, calculated with the reference price saved at that moment. The trade itself earns nothing. Each side earns when it is matched later. Such lots are marked "uses a reference price".

Example: a customer buys 1,000 USD for 43,770 TRY. Saved reference: 1 TRY = 5,600 toman.

| Lot | Base value | Price |
|---|---|---|
| Sold 1,000 USD | 245,112,000 | 245,112 |
| Bought 43,770 TRY | 245,112,000 | 5,600 |

Later we buy 1,000 USD at 244,000: **+1,112,000**. We sell the 43,770 TRY at 5,650: **+2,188,500**.

Prices keep their full precision. Only a shown total is rounded, and the rest is carried, so parts always add up to the whole.

## 4. Company money and customer money

| | Belongs to | Examples |
|---|---|---|
| Treasury assets | The company holds them | Bank accounts, cashbox, coin stock, what a supplier owes us, money on its way between our accounts |
| Customer liabilities | We owe them | Wallets, money held for requests, refunds, unallocated money |
| **Own position** | Assets minus liabilities | What we can really use |

A full bank account is not wealth: most of it may be owed to customers. Every treasury screen shows the three lines together.

**Cash** is a company account of the kind "cashbox", for the company's own use. Customers pay by bank transfer only, unless the owner decides otherwise (D-28).

## 5. What staff can enter

All are commands with preview of the entries, evidence, reason, an own permission and a [limit per person](PERMISSIONS.md#4-limits). Nobody types a balance.

| Command | Needs | Also |
|---|---|---|
| **Opening balance** of a bank account, cashbox or coin stock | Owner, statement, date, cost price for stock | Once per account. Later differences are corrections |
| **Supplier** | Name, kind, currencies, limits, agreement, screening result, status | Only active suppliers can be used |
| **Purchase or sale with a supplier** | Supplier, both amounts, price, time, settlement date | Each side is settled on its own, in parts if needed |
| **Trade outside the platform** | The same, with the reason why it was outside | Marked in every report |
| **Move between own accounts** | Both accounts, amount, bank references | Never a sale. "On its way" until both sides are seen |
| **Cost** | Kind, amount, account, and the deal it belongs to, or "general" | |
| **Correction** | The entry to reverse, reason | [Full reversal](LEDGER.md#7-corrections) and a new entry |

Supplier trades above a limit, and trades far from the reference price, show a warning and alert the owners.

## 6. Ledger entries

New accounts: **Supplier** (what a supplier owes us or we owe, per currency), **Cashbox**, **Coin stock**, **Own money on its way**, **Owner capital**. Coin stock is the company's own property. It is not a customer balance, and the platform holds no keys.

Example 1 in the ledger, in rial.

| Step | Account | Debit | Credit |
|---|---|---|---|
| Customers buy, 500,000 TRY | Held for request, IRR | 28,250,000,000 | |
| | Currency position, IRR | | 28,250,000,000 |
| | Currency position, TRY | 500,000.00 | |
| | Wallet, available, TRY | | 500,000.00 |
| Agreed with supplier, 350,000 TRY | Supplier, TRY | 350,000.00 | |
| | Currency position, TRY | | 350,000.00 |
| | Currency position, IRR | 19,425,000,000 | |
| | Supplier, IRR | | 19,425,000,000 |
| We pay the supplier | Supplier, IRR | 19,425,000,000 | |
| | Company bank, IRR | | 19,425,000,000 |
| The supplier delivers | Company bank, TRY | 350,000.00 | |
| | Supplier, TRY | | 350,000.00 |

| Step | Account | Debit | Credit |
|---|---|---|---|
| Opening stock, 100,000 TRY at 55,000 rial | Company bank, TRY | 100,000.00 | |
| | Currency position, TRY | | 100,000.00 |
| | Currency position, IRR | 5,500,000,000 | |
| | Owner capital, IRR | | 5,500,000,000 |
| Opening balance in the base currency | Company bank, IRR | 2,000,000,000 | |
| | Owner capital, IRR | | 2,000,000,000 |
| Own transfer leaves | Own money on its way, TRY | 50,000.00 | |
| | Company bank 1, TRY | | 50,000.00 |
| Own transfer arrives | Company bank 2, TRY | 50,000.00 | |
| | Own money on its way, TRY | | 50,000.00 |
| Its bank cost | Bank costs, TRY | 25.00 | |
| | Company bank 1, TRY | | 25.00 |
| Crypto delivered, 500 USDT | Currency position, USDT | 500.00 | |
| | Coin stock, USDT | | 500.00 |

**Two checks tie matching to the ledger, every day:**

1. In each currency, the open lots equal the currency position account.
2. In the base currency: position account = matched results + value of open sales − cost of open purchases.

After day 1 of example 1: 8,825,000,000 rial = 350,000,000 matched + 150,000 × 56,500 open. Every trade, match and entry must agree, or the report is not published.

## 7. Daily reconciliation

| Compared | With |
|---|---|
| Bank, cashbox and coin stock in the ledger | Statement, count or wallet balance entered by staff |
| Every bank line | An allocation, payout attempt, supplier payment, own transfer or cost |
| Open lots | Currency position |
| Sum of wallets, held money and refunds | Customer liabilities in the ledger |
| Supplier accounts | Agreed trades not yet settled, with age |
| Assets − liabilities | Own position, explained by capital, trades, commission and costs |

A difference gets a case with an owner, a reason and an end. It is never removed by changing a number.

## 8. Reports that do not change afterwards

- **Closing a day** saves a report run: cut-off time, matching policy and version, every match, totals, who published it. It cannot be edited.
- **Before closing,** late entries are sorted in by their real time and matching is calculated again.
- **After closing,** a late entry, correction or recall is matched on the day it is posted, and shown as "concerns 29 Nov" with its effect. The closed day keeps its numbers.
- **A new policy** (method, base currency, cost rule) has a start date and applies from then on. Open lots are carried over with their prices. Old runs stay as they are. A recalculation of the past is a **separate, named report** beside the original.

| Report | Shows |
|---|---|
| Open positions | Per currency: open lots with price and age, promised amounts, indicative value with its reference time |
| Matched result | Per day, currency and pair, down to each pair of trades |
| Operational result | Sample below |
| Treasury | Assets, customer liabilities, own position, suppliers |

| Operational result, day 1 and 2, case A, sample | Toman |
|---|---|
| Matched result | 42,500,000 |
| Commission | 3,200,000 |
| Bank and network costs | −1,100,000 |
| Other costs | −2,400,000 |
| **Operational net result** | **42,200,000** |
| *Not included:* open position, indicative value | Shown apart |

**Indicative value:** after day 1, 150,000 TRY are open at 5,650. If buying back costs 5,620 today, the estimate is +4,500,000. It is not in any total.

## 9. Questions for the accountant (D-24)

None of these stops the building. Each has a default, so data is complete whatever the answer.

| # | Question | Default until answered |
|---|---|---|
| 1 | Is first in, first out accepted for the operational report, and for the accounts too? | Yes for operational |
| 2 | How is the cost of opening stock proven? | Supplier invoice or statement. Without one: reference price of that day, marked "estimated" |
| 3 | How are open positions valued at month end in the accounts? | Not in our matched result. Indicative value shown apart |
| 4 | Is a sale recorded at settlement, or already at acceptance? | Settlement. Promised amounts are shown |
| 5 | Commission and costs in another currency: converted at the rate of the day, and do they become stock? | Converted with the saved reference price for the report only. They do not become stock |
| 6 | Which costs belong to a deal, and which to the month? | Bank and network costs to the deal when known, the rest to the month |
| 7 | Base currency (D-27), and the currency of the accounts | Toman for operations |

The accounting result itself (number 4) is not calculated by the platform in v1. The accountant receives the complete export.

## 10. Acceptance tests

Every table on this page is a test with exactly these numbers, in matching and in the ledger. Also:

| Case | Expected |
|---|---|
| Purchase first and sale first, same numbers | Same result |
| One trade closes many lots, and many trades close one lot | Amounts and results add up exactly |
| Random trades, thousands of times | Both checks of section 6 hold after every trade. Open lots are never on both sides |
| Two trades in the same second | Fixed order by number. Repeating gives the same matches |
| Late entry before and after closing | Sorted in. Then: shown today, closed day unchanged |
| Recall of a sale that is open, partly matched, fully matched | Zero on the open part, the rest as a new purchase at the original price |
| Move between own accounts | No lot, no result |
| Policy changed | Old runs are unchanged, byte for byte |
| Amounts above 64 bits, toman and rial input | Exact |
| Trade in a pair without the base currency | Both lots, equal value, marked |
| Crypto with six decimals against money without decimals | Nothing lost in rounding |

## 11. When it is built

Trades, prices, reference prices and costs are saved **from the first settlement** (PR 7), and the accounts above exist from PR 4. So the reports can be calculated backwards to the first day.

| PR | Part |
|---|---|
| 4 | Accounts, opening balances |
| 7, 10, 11 | A trade row with every settlement, conversion and delivery |
| 10b | Suppliers, purchases, outside trades, own transfers, costs, reconciliation |
| 13b | Matching, open positions, closing, result reports |
