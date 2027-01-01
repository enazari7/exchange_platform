# Treasury and profit

How the company's own money, stock and profit are recorded. The model in sections 2 and 3 is **confirmed** by the owner through worked examples. **Confirmed on 2027-01-01:** matching starts at zero, results are in toman (D-27), and unmatched trades are carried over. First in, first out is our technical default. Section 9 is for the formal accounts only (D-24) and does not stop the building.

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

**The matching book starts empty.** The first real sale opens a sale lot at its real price. The first real purchase opens a purchase lot at its real price. Money and stock we already had are [recorded apart](#opening-balances-and-matching). They are never turned into an invented purchase.

1. Every [trade leg](#one-trade-one-or-two-legs) is a lot: side, amount, price, time.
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

### Worked example 2: purchase first, several lots, over a month end

| Date | Trade | Matched with | Result | Open afterwards |
|---|---|---|---|---|
| 29 Nov | Buy 100,000 TRY at 5,500, the first trade of all | | | Bought 100,000 at 5,500 |
| 29 Nov | Sell 250,000 at 5,650 | 100,000 at 5,500 | +15,000,000 | Sold 150,000 at 5,650 |
| 30 Nov | Buy 80,000 at 5,600 | 80,000 at 5,650 | +4,000,000 | Sold 70,000 at 5,650 |
| 2 Dec | Buy 100,000 at 5,580 | 70,000 at 5,650 | +4,900,000 | Bought 30,000 at 5,580 |

November shows 19,000,000, December 4,900,000. The open 70,000 passes from one month to the next with its price.

### Opening balances and matching

Four numbers that are easy to confuse:

| Number | At the start | Used for |
|---|---|---|
| **Treasury opening balances:** money in banks, cashbox, coin stock | What the statement or count shows | Daily reconciliation, what we can deliver |
| **Customer liabilities:** wallets and money held for customers | What we owe, customer by customer | Own position |
| **Opening position of matching** | **Zero, always** | Operational result |
| **Opening values in the accounts** | Set by the accountant (D-24) | Formal accounts, outside the platform |

Example in TRY. Before the first trade the company holds 1,000,000 and owes customers 300,000. Then day 1 of example 1 happens, and the bank takes 25.

| TRY | Start | Day 1 | End |
|---|---|---|---|
| We hold | 1,000,000 | +350,000 bought, −25 cost | 1,349,975 |
| We owe customers | 300,000 | +500,000 sold | 800,000 |
| **Own position** | **700,000** | | **549,975** |
| Open in matching | 0 | | Sold 150,000 |

549,975 = 700,000 opening − 150,000 trades − 25 cost. The result of the day is 35,000,000, whatever the opening stock once cost.

**What this means:** if we sell old stock and never buy it back, the sale stays open and no result appears. That is intended. The screen calls it "sold, not yet bought back".

### Why first in, first out

A fixed rule, by time. It is not a setting, and staff cannot choose pairs.

Three sales and purchases: sell 100 at 5,650, sell 100 at 5,700, then buy 100 at 5,600.

| Method | Result now | Still open | Comment |
|---|---|---|---|
| **First in, first out** | 5,000 | 100 at 5,700 | **Used.** Easy to explain and check line by line. Nobody can choose the result |
| Average price | 7,500 | 100 at 5,675 | Smooth, but no single trade explains a result |
| Last in, first out | 10,000 | 100 at 5,650 | Old lots can stay open for years |
| Chosen by staff | Any | Any | The result can be steered. **Refused** |

**The order changes the result of single days, not the final total.** Once everything is matched, all methods reach the same sum. Until then a day can look better or worse only because of the order. Reports therefore always show the open amount beside the result.

## 3. What is a trade

| Event | Trade? | Price |
|---|---|---|
| Customer purchase settled, conversion approved, crypto delivered | **Yes**, when the ledger posts it | Exactly the accepted price |
| Accepted but not paid | No. Shown as "promised" beside the open position | |
| Purchase from or sale to a supplier | **Yes, for the part where both sides have settled.** An agreement alone is not a trade. [Steps](#supplier-deals) | The agreed price |
| Trade outside the platform, entered by staff | **Yes**, if both sides are already settled. Otherwise it is entered as a supplier deal | As on the evidence |
| Opening balance, money put in or taken out by the owners | **No.** [Why](#opening-balances-and-matching) | |
| Recall that undoes a purchase, whole or [in parts](#undoing-a-trade-in-parts) | **Yes**, the opposite of the original at the original price. It first closes what is still open of that same sale, with result zero | Original price |
| Recovery at today's price ([case C](LEDGER.md#c-the-money-was-converted-afterwards)) | **Yes**, a purchase | Today's price |
| Deposit, withdrawal, refund, moving money between our own accounts | **No** | |
| Commission, bank and network costs | **No**. Own lines | |

### Different currencies and pairs

Results are measured in **toman** (D-27, approved), stored in rial. One toman is ten rial. Every input and output names its unit.

- **Toman is in the pair:** the exact price is used.
- **It is not,** for example a customer buys USD with TRY: this is a sale of USD **and** a purchase of TRY. Both get the same base value, calculated with the reference price saved at that moment. The trade itself earns nothing. Each leg earns when it is matched later. Such lots are marked "uses a reference price".

Example: a customer buys 1,000 USD for 43,770 TRY. Saved reference: 1 TRY = 5,600 toman.

| Leg | Base value in toman | Price |
|---|---|---|
| Sold 1,000 USD | 245,112,000 | 245,112 |
| Bought 43,770 TRY | 245,112,000 | 5,600 |

Later we buy 1,000 USD at 244,000: **+1,112,000**. We sell the 43,770 TRY at 5,650: **+2,188,500**.

#### One trade, one or two legs

| Record | Holds | Rule |
|---|---|---|
| `trades` | Trade ID, kind, source record, journal, time, base value in rial, reference snapshot, the trade it reverses | One row for each source record and for each journal. Never edited |
| `trade_legs` | Trade ID, leg number 1 or 2, currency, side, amount, base value | Unique on trade and number, and on trade and currency. Never edited |

- **Toman in the pair:** one leg, for the other currency. Its base value is the exact rial amount in the journal.
- **Toman not in the pair:** two legs, one sold and one bought, with the **same** base value. The database checks this at commit.
- Trade, legs and journal are written in **one** transaction, or not at all.
- **The same command again** finds the source record and returns the first trade. No second leg can appear.
- **Reversal:** a new trade that names the original, once. It has the same legs with opposite sides, at the original amounts and base value. Each leg first closes what is still open of the original leg, with result zero. Only the rest is matched in the normal order.
- Matches point to legs. The matched amount of a leg never exceeds its amount.

#### Undoing a trade in parts

A [partial recall](LEDGER.md#several-recalls-of-one-purchase) undoes only a part. Each recovery is its own trade of the kind "part undone", with its own number, journal and time.

- It names the original. Both legs get the **same** base value, as in every trade.
- Under a lock on the original: amounts and base value undone never exceed the original. **The last part takes the exact rest,** so all parts together equal the original.
- Each leg first closes what is still open of the original leg. Only the rest is matched in the normal order, at the original price.
- A trade with an undone part cannot be reversed in full any more, and a reversed trade cannot be undone in parts. A wrong part is reversed itself, latest first.

Example: the 1,000 USD above, base value 245,112 toman each. 600 were already matched with a purchase at 244,000. Then the two recalls of 228.46 and 771.54 USD.

| Event | USD result, toman | Open after it |
|---|---|---|
| 600 matched before | +667,200 | 400 sold |
| First part, 228.46, all from the open part | 0 | 171.54 sold |
| Last part, 771.54: 171.54 from the open part, 600 as a purchase | 0 | 600 bought at 245,112 |
| Later 600 sold at 245,500 | +232,800 | 0 |
| **Together** | **900,000** | |

Money is rounded to the cent, so a single part can show a difference of a few rial. In the TRY leg here it is +235 rial in the first part and −235 in the last. After the last part it is zero.

Prices keep their full precision. Only a shown total is rounded, and the rest is carried, so parts always add up to the whole.

## 4. Company money and customer money

| | Belongs to | Examples |
|---|---|---|
| Treasury assets | The company holds them | Bank accounts, cashbox, coin stock, what a supplier owes us, money on its way between our accounts |
| Customer liabilities | We owe them | Wallets (available and reserved), money held for requests, unallocated money, refunds payable. Always these four |
| **Own position** | Assets minus liabilities | What is really ours |
| **Free stock** | What we can still promise in a currency | [One definition](WORKFLOWS.md#what-we-can-deliver): without what others owe us, and after promises and the reserve |

A full bank account is not wealth: most of it may be owed to customers. Every treasury screen shows the three lines together.

**Cash** is a company account of the kind "cashbox", for the company's own use. Customers pay by bank transfer only, unless the owner decides otherwise (D-28).

## 5. What staff can enter

All are commands with preview of the entries, evidence, reason, an own permission and a [limit per person](PERMISSIONS.md#4-limits). Nobody types a balance.

| Command | Needs | Also |
|---|---|---|
| **Opening balance** of a bank account, cashbox, coin stock or customer wallet | Owner, statement or count, date. **Amount only, no price** | Once per account. Later differences are corrections |
| **Money put in or taken out by the owners** | Owner, bank transaction | Never a trade |
| **Supplier** | Name, kind, currencies, limits, agreement, screening result, status | Only active suppliers can be used |
| **Supplier deal** | Supplier, both amounts, price, time, settlement date | [Steps below](#supplier-deals). Each side can settle in parts |
| **Trade outside the platform** | The same, both bank transactions, and the reason why it was outside | Marked in every report |
| **Move between own accounts** | Both accounts, amount, bank references | Never a sale. "On its way" until both sides are seen |
| **Cost** | Kind, amount, account, and the deal it belongs to, or "general" | |
| **Correction** | The entry to reverse, reason | [Full reversal](LEDGER.md#7-corrections) and a new entry |

Supplier deals above a limit, and trades far from the reference price, show a warning and alert the owners.

### Supplier deals

| State | Meaning | Counts as | Next |
|---|---|---|---|
| Draft | Being written | Nothing | Agreed, deleted |
| **Agreed** | Both said yes. Nothing moved | **Committed** | Partly settled, completed, cancelled, failed |
| **Partly settled** | At least one payment or delivery is recorded | The completed part is a trade. The rest is committed | Completed, cancelled, failed |
| **Completed** | Both sides settled in full | Trade | Final |
| **Cancelled** | Both agreed to stop. The rest will not happen | Completed part stays a trade | Final |
| **Failed** | The supplier did not do it and we ended it | Completed part stays a trade | Final |

**The completed part is the part where both sides are done.** In a purchase that is the smaller of "delivered" and "paid for". If we paid everything and 200,000 of 350,000 arrived, 200,000 are completed. If everything arrived and we paid nothing, nothing is completed yet.

- Each payment and delivery is a recorded bank transaction, cash or coin movement, allocated to the deal. It can be used once.
- Each time the completed part grows, **one** trade is saved for the growth, with one journal. It is calculated from the totals under a lock on the deal, so the same step twice adds nothing. The last part takes the rounding rest, so the parts equal the deal exactly.
- **Its time in matching is set by the bank:** the later booking time of the two sides, not the time of typing. So nobody can move a result to another day by waiting. Its price is the agreed one.
- **Committed is never profit.** It stands beside the open position as "agreed, not completed", with supplier, age and due date. It does not make [room in the exposure limits](WORKFLOWS.md#10-exposure-limits). Each supplier has a limit for committed amounts plus what they already owe us.

| Case | What happens |
|---|---|
| Mistake, nothing settled yet | Cancel and agree again. An agreement is never edited |
| Mistake after a completed part | The wrong movement and the trade it completed are [reversed in full](#one-trade-one-or-two-legs). The completed total goes down by that part. Then the correct one is entered |
| Cancelled or failed with money open | The money stays as "supplier owes us", or "we owe", with an age and a case until it is returned |
| The supplier never returns it | Loss, written off by an owner. Its own line in the result, never mixed with matching |
| Delivered more than agreed | The surplus is not allocated. It goes back or becomes a new deal |
| Same bank line on two deals | Refused |

Example: 350,000 TRY at 5,550, we pay all, the supplier delivers 200,000. Customers bought 500,000 at 5,650 before.

| Event | Completed | Matched result | Committed |
|---|---|---|---|
| Agreed | 0 | 0 | 350,000 |
| We pay 1,942,500,000 toman | 0 | 0 | 350,000 |
| 200,000 arrive | 200,000 | **+20,000,000** | 150,000 |
| Case A: 150,000 more arrive | 350,000 | +15,000,000, together **35,000,000** | 0 |
| Case B: cancelled, 832,500,000 toman come back | 200,000 | Stays 20,000,000 | 0 |

## 6. Ledger entries

New accounts: **Supplier** (what a supplier owes us or we owe, per currency), **Cashbox**, **Coin stock**, **Own money on its way**, **Opening balance** and **Owner capital**, both per currency. Coin stock is the company's own property. It is not a customer balance, and the platform holds no keys.

Example 1 in the ledger, in rial.

| Step | Account | Debit | Credit |
|---|---|---|---|
| Customers buy, 500,000 TRY | Held for request, IRR | 28,250,000,000 | |
| | Currency position, IRR | | 28,250,000,000 |
| | Currency position, TRY | 500,000.00 | |
| | Wallet, available, TRY | | 500,000.00 |
| Agreed with supplier, 350,000 TRY | No entry. It is only a commitment | | |
| We pay the supplier | Supplier, IRR | 19,425,000,000 | |
| | Company bank, IRR | | 19,425,000,000 |
| The supplier delivers | Company bank, TRY | 350,000.00 | |
| | Supplier, TRY | | 350,000.00 |
| Completed, same transaction as the last of the two | Supplier, TRY | 350,000.00 | |
| | Currency position, TRY | | 350,000.00 |
| | Currency position, IRR | 19,425,000,000 | |
| | Supplier, IRR | | 19,425,000,000 |

The partial example: 200,000 of 350,000 arrive, then the rest is cancelled.

| Step | Account | Debit | Credit |
|---|---|---|---|
| We pay the supplier | Supplier, IRR | 19,425,000,000 | |
| | Company bank, IRR | | 19,425,000,000 |
| 200,000 TRY arrive | Company bank, TRY | 200,000.00 | |
| | Supplier, TRY | | 200,000.00 |
| 200,000 completed | Supplier, TRY | 200,000.00 | |
| | Currency position, TRY | | 200,000.00 |
| | Currency position, IRR | 11,100,000,000 | |
| | Supplier, IRR | | 11,100,000,000 |
| Cancelled, money back | Company bank, IRR | 8,325,000,000 | |
| | Supplier, IRR | | 8,325,000,000 |

Entries that are **not** trades:

| Step | Account | Debit | Credit |
|---|---|---|---|
| Opening balance, bank | Company bank, TRY | 1,000,000.00 | |
| | Opening balance, TRY | | 1,000,000.00 |
| Opening balance, customer wallet | Opening balance, TRY | 300,000.00 | |
| | Wallet, available, TRY | | 300,000.00 |
| Opening balance, coin stock | Coin stock, USDT | 5,000.00 | |
| | Opening balance, USDT | | 5,000.00 |
| Owners put money in | Company bank, IRR | 2,000,000,000 | |
| | Owner capital, IRR | | 2,000,000,000 |
| Own transfer leaves | Own money on its way, TRY | 50,000.00 | |
| | Company bank 1, TRY | | 50,000.00 |
| Own transfer arrives | Company bank 2, TRY | 50,000.00 | |
| | Own money on its way, TRY | | 50,000.00 |
| Its bank cost | Bank costs, TRY | 25.00 | |
| | Company bank 1, TRY | | 25.00 |

Crypto delivered to a customer, 500 USDT. This is the last step of a trade:

| Step | Account | Debit | Credit |
|---|---|---|---|
| Delivered | Currency position, USDT | 500.00 | |
| | Coin stock, USDT | | 500.00 |

**Three checks tie everything to the ledger, every day.** "Bought" counts as plus, "sold" as minus:

1. **Trades.** In each currency except rial, open lots = currency position account. Only trades touch this account.
2. **Results.** In rial, position account = matched results + value of open sales − cost of open purchases.
3. **Own money.** In each currency, own position = opening balance + owner capital + currency position + commission − costs − losses ± rounding. Own position is what we hold and are owed, minus what we owe.

After day 1 of example 1, check 2: 8,825,000,000 rial = 350,000,000 matched + 150,000 × 56,500 open. Check 3 in TRY: 549,975 = 700,000 + 0 − 150,000 + 0 − 25. If a check fails, the report is not published.

## 7. Daily reconciliation

| Compared | With |
|---|---|
| Bank, cashbox and coin stock in the ledger | Statement, count or wallet balance entered by staff |
| Every incoming bank line | An allocation, or "not allocated" with its age |
| Every outgoing line of bank, cashbox and coin stock | [One explanation](#every-outgoing-line-has-one-explanation) |
| Open lots | Currency position. [Check 1](#6-ledger-entries) |
| Sum of wallets, held money, unallocated money and refunds payable | Customer liabilities in the ledger |
| Supplier accounts | Payments and deliveries of deals that are not completed, with age |
| Assets − liabilities | Own position, explained line by line. [Check 3](#6-ledger-entries) |
| Received on each company account today | [Reservations and real use](WORKFLOWS.md#room-on-a-receiving-account) |

A difference gets a case with an owner, a reason and an end. It is never removed by changing a number.

### Every outgoing line has one explanation

**The one list for payouts, bank, treasury and reports.** Each outgoing line is allocated completely. Usually to one kind. If one line holds two things, for example 1,015 with 15 cost, it is split, and the parts equal the line.

| Kind | Allocated to | Evidence | PR |
|---|---|---|---|
| Withdrawal, refund, crypto delivery | Payout attempt, by its ID. Also a [replacement](WORKFLOWS.md#replacement-after-a-wrong-transfer) | Attempt ID, proof, receiving account | 10, 11 |
| Wrong transfer, or the part that was too much | The same attempt, as payout error | Statement, incident | 10 |
| Recall taken by the bank | Recall case | Bank notice or statement | 10 |
| Supplier payment | Supplier deal | Agreement, supplier's account | 10b |
| Move between own accounts | Own transfer | Both accounts, both references | 10b |
| Bank or network cost | Cost, with the deal or payout it belongs to | Statement, network receipt | 10, 10b |
| Other authorised cost | Cost, general | Invoice, person with permission and limit | 10b |
| Paid to the owners | Owner capital | Owner's command | 10b |

- Only withdrawals, refunds and crypto deliveries need a payout attempt. **A supplier payment without an attempt is correct, not an alarm.**
- Each target can be used once. A line already explained cannot explain anything else.
- **No explanation = critical.** All owners are alerted. New payouts from this account stop until it is explained. "Cost" is not a way out: it needs its own permission, limit and evidence.
- Until PR 10b, in the test system, a line of a kind that does not exist yet stays an open case. Nobody can close it by a note.

Example, one day on a TRY account:

| Line | Explanation | Result |
|---|---|---|
| 5,015 | Attempt PX-2050-1 with 5,000, cost 15 | Explained |
| 50,000 | Supplier deal | Explained |
| 20,000 | Own transfer to company account 2, arrived | Explained |
| 300 | Invoice, other cost | Explained |
| 1,200 | Nothing | **Critical** |

## 8. Reports that do not change afterwards

- **The reporting day** ends at a closing time in a named time zone. Both are settings, example 18:00 in Istanbul. A change of closing time or zone applies from a future day, so no minute is missing or counted twice.
- **Closing a day** saves a report run: cut-off time, version of the matching rule, every match, totals, who published it. It cannot be edited.
- **Before closing,** late entries are sorted in by their real time and matching is calculated again.
- **After closing,** a late entry, correction or recall is matched on the day it is posted, and shown as "concerns 29 Nov" with its effect. The closed day keeps its numbers.
- **A new version of a rule** (a change in the software, or the cost rule) has a start date and applies from then on. Open lots are carried over with their prices. Old runs stay as they are. A recalculation of the past is a **separate, named report** beside the original.

| Report | Shows |
|---|---|
| Open positions | Per currency: open lots with price and age, promised to customers, agreed with suppliers, indicative value with its reference time |
| Matched result | Per day, currency and pair, down to each pair of trades |
| Operational result | In toman, with TRY and USD beside it. Sample below |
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

### The same result in TRY and USD

The toman result is the official one. Each daily report also shows it in TRY and USD, calculated with **our own buying rate of that day**.

| Point | Rule |
|---|---|
| Which rate | "We buy" of the **reporting level**, from the published price group that was valid at the closing time |
| Reporting level | A report setting. **Default: Public.** Staff with the permission can choose another active price level, with preview, reason and history. **What counts is the setting that was published at the closing time,** not when the job runs. A level in use here cannot be switched off |
| When | Level and rate of the closing time. A late job gives the same result. [How](#what-counts-at-the-closing-time) |
| Saved with the report | Price level, currency, rate, price group and snapshot number, source, its time, rule version, and who or what supplied it |
| Calculation | Toman ÷ rate, rounded to two decimals, for the matched result and for the net result |
| **No valid rate at closing** | The toman report is published as usual. The equivalent says **"not available: no valid rate at closing"**. Never zero, never the rate of another day |
| Added later by hand | With permission: rate, the day and time it is for, source, evidence, reason. Shown as "entered by hand" |
| Wrong rate by hand | A new version. The old one stays visible. The original report is not rewritten |
| Rates or the reporting level change later | **Nothing changes** in reports already made |

| Day | Net, toman | We buy TRY | In TRY | We buy USD | In USD |
|---|---|---|---|---|---|
| 1 | 34,900,000 | 5,510 | 6,333.94 | 243,500 | 143.33 |
| 2 | 7,300,000 | 5,520 | 1,322.46 | 244,000 | 29.92 |
| **Sum of the days** | **42,200,000** | | **7,656.40** | | **173.25** |
| *Whole period at the rate of day 2* | 42,200,000 | 5,520 | 7,644.93 | 244,000 | 172.95 |

#### What counts at the closing time

Settings, price groups and rates all have a publishing time given by the server, and old versions are kept. Publishing into the past is not possible. So the state at any closing time can always be found again.

1. For each day, one record is saved: closing time, number of the report settings, price level, price group, and for TRY and USD the rate with its snapshot, or "none valid". It can be written once.
2. **Counts:** published at or before the closing time. One second later belongs to the next day. The job takes the publishing lock first, so a publication that is just being saved is not missed.
3. **The job runs late, or missed several days:** each day is made on its own, oldest first, with the state of its own closing time. The result is the same as on time.
4. **From PR 7 on** these records are saved daily. The first settings (18:00, Istanbul, Public) are part of the installation. Without them no settlement is possible. The page to change them comes in PR 13b.

| Closing time 18:00 | Level | Report of the day |
|---|---|---|
| 1 Dec, 19:00: changed from Public to Partner | | |
| 1 Dec, 20:00: the late job closes 1 Dec | Public | 1 Dec uses **Public** |
| 2 Dec, 17:00: changed to VIP. 17:30: back to Partner | | |
| 4 Dec: the job closes 2 and 3 Dec | Partner, Partner | The state at 18:00 of each day |

**Rates added later** are their own numbered records: version 1, correction 2, correction 3, each with day, rate, source, evidence, person and reason. The report of the day stays as published, "not available" included, and its export gives the same file again. A second view, "with later rates", names the version it uses. Week and month sums do the same.

**Weeks and months** show the first kind, "sum of daily equivalents". The second kind is an extra line that names its rate and date: "period total at the rate of 2 Dec". The two are never mixed. If one day has no rate, the sum says "1 of 2 days" and is marked incomplete.

## 9. Questions for the accountant (D-24)

**Formal approval is needed before real operation, not before building.** The operational report is confirmed and does not wait for these answers.

| # | Question | Default until answered |
|---|---|---|
| 1 | Which matching method do the formal accounts use? | Ours is operational only |
| 2 | How are the opening balances valued in the accounts? | We deliver amounts and dates, no price. The operational book starts at zero |
| 3 | How are open positions valued at month end in the accounts? | Not in our matched result. Indicative value shown apart |
| 4 | Do the accounts record a deal at settlement, or already at agreement? | Settlement of both sides. Promised and agreed amounts are shown |
| 5 | Commission and costs in another currency: converted at the rate of the day, and do they become stock? | Converted with the saved reference price for the report only. They do not become stock |
| 6 | Which costs belong to a deal, and which to the month? | Bank and network costs to the deal when known, the rest to the month |
| 7 | The currency of the accounts | Open. Operations use toman |

The accounting result itself (number 4) is not calculated by the platform in v1. The accountant receives the complete export.

## 10. Acceptance tests

Every table on this page is a test with exactly these numbers, in matching and in the ledger. Also:

| Case | Expected |
|---|---|
| Purchase first and sale first, same numbers | Same result |
| One trade closes many lots, and many trades close one lot | Amounts and results add up exactly |
| Random trades, thousands of times | All checks of section 6 hold after every trade. Open lots are never on both sides |
| Opening balances of 1,000,000 TRY and 300,000 owed, then day 1 | Result 35,000,000. Own position 549,975. No lot from the opening. All three checks hold |
| First trade ever is a sale, or a purchase | One open lot at its real price, result zero |
| Conversion USD to TRY | Two legs, same base value, one journal |
| The same conversion command twice, a crash between the legs, two workers at once | One trade with two legs, or none |
| Conversion reversed: both legs open, one partly matched, one fully matched | Zero on the open part, the rest at the original base value. Second reversal refused |
| Two legs with different base value, second trade for one journal | Refused by the database |
| Supplier deal agreed, paid, or delivered, but not both | No trade, no result, committed |
| The partial example, then case A and case B | 20,000,000, then 35,000,000 or unchanged |
| Completion typed a day after both bank bookings, before and after closing | Counts on the booked day, or as a [late entry](#8-reports-that-do-not-change-afterwards) |
| Supplier deal settled in many parts with uneven amounts | Parts equal the deal to the last rial. The same step twice adds nothing |
| Delivery and payment recorded at the same moment | One completion |
| Deal cancelled while a delivery arrives | Recorded first: completed. Recorded after: not allocated, a person decides |
| Equivalents in TRY and USD | Exactly the table in section 8 |
| Reporting level changed at 17:59:59, 18:00:00, 18:00:01, and at 19:00 before a late job | New, new, old, old level for that day |
| Level changed twice between two closing times. Job off for three days with a change on each | Each day has the state of its own closing time. Same result as a job on time |
| Publication being saved at the moment of closing | Counted in exactly one day |
| Settlement without first report settings | Refused |
| Missing rate added, corrected, corrected again | Three versions. Original report and its export unchanged, byte for byte |
| Reporting level changed without permission | Refused, also through the API |
| No valid USD rate at closing, rate added later by hand | Toman report published, USD "not available". The view with later rates shows it as by hand |
| Prices published after closing, closing job runs late | Saved equivalents unchanged. The rate of the closing time is used |
| Period with one missing rate | Marked incomplete. Never silently smaller |
| Closing time moved, both clock changes | Each trade is in exactly one day |
| Two trades in the same second | Fixed order by number. Repeating gives the same matches |
| Late entry before and after closing | Sorted in. Then: shown today, closed day unchanged |
| Recall or reversal of a sale that is open, partly matched, fully matched | Zero on the open part, the rest as a new purchase at the original price |
| The [undone-in-parts example](#undoing-a-trade-in-parts), and random parts | 900,000. All parts together equal the original in amount and base value |
| Full reversal after an undone part, part after a full reversal | Refused |
| Move between own accounts | No lot, no result |
| Rule version changed | Old runs are unchanged, byte for byte |
| Amounts above 64 bits, toman and rial input | Exact |
| Trade in a pair without toman | Both legs, equal value, marked |
| Crypto with six decimals against money without decimals | Nothing lost in rounding |

## 11. When it is built

Trades, prices, reference prices and costs are saved **from the first settlement** (PR 7), and the accounts above exist from PR 4. So the reports can be calculated backwards to the first day. The daily job saves settings and rates of each [closing time](#what-counts-at-the-closing-time) from PR 7 on.

| PR | Part |
|---|---|
| 4 | Accounts, opening balances |
| 7 | First report settings, daily record of the closing time |
| 7, 10, 11 | A trade with its legs for every settlement, conversion, delivery and undone part |
| 10 | Explanation of outgoing lines: payouts, wrong transfers, recalls and their costs |
| 10b | Suppliers, supplier deals in parts, outside trades, own transfers, costs, owner capital, all explanations, reconciliation |
| 13b | Matching, open positions, closing, TRY and USD equivalents, later rates, page for report settings, result reports |
