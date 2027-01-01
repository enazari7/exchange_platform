# Commissions

Threshold rules and separate commission are **confirmed**. The amounts below are examples, not business values. The owner sets the real ones (D-11). What each threshold is measured on is proposed (D-26).

## 1. Two different things

| | Exchange margin | Commission |
|---|---|---|
| What | The difference between the reference price and our price | A separate charge for a service |
| Set in | [Price levels](RATES-AND-TELEGRAM.md#2-price-levels) | Commission rules, this page |
| Customer sees | The rate | Its own line, also when it is zero |
| Zero possible | Not planned | Yes. We still earn the margin |
| Ledger | Currency position | Commission income |

Bank and network costs are a third thing. They are expenses, recorded when staff enter them. If a cost is passed on to the customer, it is its own line, never hidden in the commission.

## 2. The rule

**Below the threshold the commission is charged. At or above the threshold it is zero.** An amount equal to the threshold is free.

| Example rule | Below | From |
|---|---|---|
| TRY | commission | 10,000 TRY: free |
| USD | commission | 1,000 USD: free |
| EUR | commission | 1,000 EUR: free |

A rule holds: service, who it is for, currency or pair, threshold and its currency, percent, fixed amount, minimum, maximum, commission currency, start and end, reason, active switch. A rule without a threshold always charges. A rule may also say "no commission".

**Calculation:** percent × amount + fixed amount, then minimum and maximum, then rounded up to the smallest unit. The percent applies to the amount the customer pays before commission.

## 3. What is measured, by service

Proposed defaults. An administrator can choose the other side of the pair in a rule. An amount is never converted into a third currency to test a threshold.

| Service | Threshold is measured on | Commission is paid in | How |
|---|---|---|---|
| Buy currency | The currency **bought** | The currency paid | Added to the total |
| Sell currency (in v1 this is a conversion) | The currency **sold** | The currency sold | Added to the amount taken |
| Convert | The currency **given** | The currency given | Added to the amount taken |
| Deposit | The amount that arrived | The same | Taken from the credit |
| Withdraw | The amount sent out | The same | Added to the amount taken |
| Buy crypto | The amount of coin | The currency paid | Added to the total |

Partner transactions use the same services with rules for the partner's price level. **One measured side for each service or pair.** It is a setting, with the table as its first value. **A service without a rule has no commission.** The admin page lists such services in words, so that this is a choice and not an accident.

## 4. Which rule applies

Exactly **one** rule is used, as a whole. Rules are never added together. The service must match. Then the first match in this order:

| | Pair | Currency | Any currency |
|---|---|---|---|
| This customer | 1 | 2 | 3 |
| The customer's price level, partners included | 4 | 5 | 6 |
| Everyone | 7 | 8 | 9 |
| No match | No commission | | |

- **Pair rules** (1, 4, 7) say themselves which side they measure. There is one per cell.
- **Currency rules** (2, 5, 8) are looked up **only** for the currency on the measured side from section 3. A rule for the other side is not considered.
- **Any-currency rules** (3, 6, 9) have no threshold, because a threshold needs a currency. They always charge, or never.
- So at most one rule fits each cell, and the first cell with a rule wins. The preview also lists rules that were not considered and why.
- Two active rules for the same cell and time are **refused when publishing**.
- A special exemption is a rule for one customer that says "no commission", with a reason and an end date.
- **Waiving or reducing in one case:** see [below](#one-case-only).
- Price levels and commission rules are chosen separately. A Gold rate does not bring a Gold commission unless a rule says so.

### Both sides have a rule

A customer buys 300 USD for 13,164.00 TRY. There is a TRY rule (free from 10,000) and a USD rule (free from 1,000).

| Measured side | Rule used | Result |
|---|---|---|
| Bought, the first value | USD | 300 is below 1,000: **commission** |
| Paid | TRY | 13,164 is above 10,000: **free** |

The two never apply together. This is why the side is one clear setting, and why the preview shows the result for both sides. The owner chooses (D-26).

### One case only

An employee with the permission can waive or reduce the commission of **one** enquiry, quote or proposal. A rule is better when it happens often.

- Only **before** the customer accepts. Afterwards it needs a [new version of the terms](WORKFLOWS.md#terms-and-proposals). A charged commission is never edited.
- Reason from a list plus text. A limit per person and day, in money. Never below zero, and never an increase.
- The calculation keeps the normal commission, the reduction, who and why. Reports show waived amounts per employee.

**Rules cover everything else:** percent, fixed amount or both, minimum and maximum, per service, pair, customer, level or partner, with start and end. Who may edit them is a [permission](PERMISSIONS.md#3-permissions).

## 5. Worked example

Public price 43.88, sample rule: 100 TRY below 1,000 USD.

| Customer buys | Price | Commission | Total |
|---|---|---|---|
| 999.99 USD | 43,879.57 TRY | 100.00 TRY | 43,979.57 TRY |
| **1,000.00 USD** | 43,880.00 TRY | 0.00 | **43,880.00 TRY** |
| 1,000.01 USD | 43,880.44 TRY | 0.00 | 43,880.44 TRY |

**A side effect to know:** just below the threshold a customer pays more in total for less currency. The calculator therefore shows "No commission from 1,000 USD". The preview warns the administrator when the step is large.

Splitting a large purchase never avoids a commission, because small amounts are the ones that are charged.

## 6. When the amount changes

1. The quote shows rate, commission and final amount before the customer confirms.
2. The rule **version** is fixed when the quote is accepted. A rule changed later does not touch the request.
3. If the customer accepts a new price after a late payment, the same version is calculated again, and the new total is shown before they accept.
4. Paid too little and the customer accepts [new terms](WORKFLOWS.md#terms-and-proposals) for what arrived: the same version is applied to the smaller amount. This can bring it below the threshold, so the new commission is shown before the customer agrees.
5. Paid too much: the agreed amount counts. No second commission.
6. Refused or cancelled: no commission.

## 7. Charged once

- Commission is its own line in the same ledger journal as the settlement, which can exist only once per request. A repeated command cannot charge again.
- Every version of the terms has its own calculation. The database allows one settlement per request, so **one** calculation is charged. The others stay as history.
- A recall or refund never edits it. When recalls undo the whole deal, at once or in parts, the commission is given back **once**, in [its own entry](LEDGER.md#several-recalls-of-one-purchase). While a part of the deal stands, it stays.
- The checks that stop customers from trading against us ([price rules](RATES-AND-TELEGRAM.md#checks-before-a-price-rule-can-be-published)) assume zero commission, so a free transaction is still safe.

**Saved with every calculation:** terms version, whether it was charged, result (charged, free by threshold, exempt, reduced, no rule), rule and version, threshold, measured amount and currency, basis, percent, fixed amount, limits, commission amount and currency, final customer amount.

## 8. For the administrator

One page with all rules, a list of services without a rule, and a preview: choose customer or level, service, pair and amount. It shows the rule used and why, and always three lines: just below, at, and just above the threshold. Publishing follows the [settings rules](ADMIN-CONFIGURATION.md).
