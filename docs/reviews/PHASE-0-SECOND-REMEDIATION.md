# Answer to the SECOND review

2027-01-01. Codex reviewed commit `4f996ec13ce65f0b789ee7694b0b1dc0bc1ad671` and asked for nine corrections: P1 three, P2 four, P3 two. All nine are corrected **on paper**. Nothing is built, so nothing is proven in software yet. Each finding closes finally when the tests of its pull request pass.

Unchanged: all confirmed decisions, the architecture, 22 pull requests, screens, gates, the Keycloak condition for assisted registration, and every earlier FIRST finding.

## 1. Closure matrix

| Finding | Corrected in | The rule that decides | Example | Accepted when | PR | What remains |
|---|---|---|---|---|---|---|
| **F-01** P1 Recalls in parts | [LEDGER 4](../LEDGER.md#several-recalls-of-one-purchase), [LEDGER 7](../LEDGER.md#7-corrections), [TREASURY 3](../TREASURY-AND-PNL.md#undoing-a-trade-in-parts), [COMMISSIONS 7](../COMMISSIONS.md#7-charged-once), [DATABASE 3](../DATABASE.md#3-rules-that-prevent-loss-or-duplicates) | Recoveries are counted together. Amounts, base value and commission undone never exceed the original. The last one takes the exact rest. Full reversal **or** parts, never both | 10,000, then 33,770 TRY: 228.46 + 771.54 USD, rounding 0.31 and back, debt 0. With commission, without enough money, half matched | [Tests 4c](../TESTING.md#4c-bank-recall-pr-10): all orders of events, random sequences, matching 900,000 | 4, 10, 13b | The right to take money back needs contract terms (D-6). Money already withdrawn stays a debt |
| **F-02** P1 Returned refunds | [LEDGER 6](../LEDGER.md#what-a-returned-payment-does), [LEDGER 3](../LEDGER.md#3-refunds), [WORKFLOWS 6](../WORKFLOWS.md#payout-attempts) | The kind of payout decides where returned money goes. A refund returns to its own refund payable, never to a wallet. One bank line, one allocation | 1,230 refunded to an unknown payer, 1,215 come back: refund payable 1,230 again | [Tests 4b](../TESTING.md#4b-payouts-and-refunds): every kind, third party, restricted customer, parts, repeats | 10. Supplier returns 10b, crypto 11 | A person must recognise which attempt came back. Until then it stays unallocated |
| **F-03** P1 Wrong transfer and replacement | [WORKFLOWS 6](../WORKFLOWS.md#replacement-after-a-wrong-transfer), [LEDGER 6](../LEDGER.md#6-payouts-that-go-wrong), [PERMISSIONS 4](../PERMISSIONS.md#4-limits) | Delivered to the right account never exceeds what is owed. What left the bank is recorded apart and in full. One owner approval, one incident, one attempt | Owed 1,000, left the bank 2,000, delivered 1,000, 950 back, loss 50 | [Tests 4b](../TESTING.md#4b-payouts-and-refunds): two owners at once, partly wrong, comes back before and after, uncertain | 10, 11 | Nobody can stop a second transfer made directly in the bank. The daily comparison finds it |
| **F-04** P2 Instructions | [WORKFLOWS 2](../WORKFLOWS.md#what-an-instruction-counts), [LEDGER 2](../LEDGER.md#2-bank-transactions-and-allocation), [DATABASE 3](../DATABASE.md#3-rules-that-prevent-loss-or-duplicates) | Allocated + still open + not yet instructed = total. The original amount never changes and is never added up | A 60 with 40 received, A2 60 replaced, A3 20, B 57: 117, with reserved room at each step | [Tests 4](../TESTING.md#4-settlement): the example, old instructions in both orders, late arrival | 7 | The customer must have been told about each change. Real bank timing is unknown |
| **F-05** P2 Free stock | [WORKFLOWS 10](../WORKFLOWS.md#what-we-can-deliver), [TREASURY 4 and 7](../TREASURY-AND-PNL.md#4-company-money-and-customer-money), [REPORTING 2](../REPORTING.md#2-reports) | Every amount is in exactly one line: wallets, held, not allocated, refunds, other dues, promised, reserve | 100,000 in the bank, 30,000 wallets, 50,000 held: free 20,000, not 70,000 | [Tests 4a](../TESTING.md#4a-exposure-limits-pr-7): the example step by step, random steps, two at once | 7, report 9 | Coin stock depends on a figure staff enter |
| **F-06** P2 Personal limits | [PERMISSIONS 4 and 8](../PERMISSIONS.md#4-limits), [DATABASE 1](../DATABASE.md#1-tables), [DELIVERY-PLAN](../DELIVERY-PLAN.md#dependencies-checked) | No limit record means zero. Checked and raised in the same transaction from the first settlement | Limit 100, used 70, twice 20 for two customers: one passes, 90 used | [Tests 3 and 4](../TESTING.md#4-settlement): zero at the start, one employee and two customers, no deadlock | Records 3, use 7, full editor 3b | One owner alone cannot raise their own limit. A second owner is advised |
| **F-07** P2 Closing time | [TREASURY 8](../TREASURY-AND-PNL.md#what-counts-at-the-closing-time), [DATABASE 1](../DATABASE.md#1-tables), [ADMIN](../ADMIN-CONFIGURATION.md) | What was published at the closing time counts, whenever the job runs. Later rates are versions beside the report | Level changed at 19:00, job at 20:00: the 18:00 report uses the old level | [Tests](../TREASURY-AND-PNL.md#10-acceptance-tests): late job, missed days, two changes, rate corrected twice, same export | Record 7, page 13b | If no valid rate was published, TRY or USD stays "not available" |
| **F-08** P3 Lock order | [LEDGER 8](../LEDGER.md#8-database-transactions-and-locks), [ARCHITECTURE 6](../ARCHITECTURE.md#6-requests), [DATABASE 4](../DATABASE.md#4-concurrency) | One list of ten, in one place. Personal limits are number 7. Other pages only link to it | One employee, two customers: they meet at number 7, one waits | Opposite orders finish without a lasting deadlock | 4, then all | Speed under load is measured before real money |
| **F-09** P3 Outgoing lines | [TREASURY 7](../TREASURY-AND-PNL.md#every-outgoing-line-has-one-explanation), [WORKFLOWS 6](../WORKFLOWS.md#payout-attempts), [REPORTING 2](../REPORTING.md#2-reports) | Every line is explained completely, each target once. Only payouts need an attempt. No explanation stays critical | Five lines of one day: four explained, one critical | [Tests 4b](../TESTING.md#4b-payouts-and-refunds): each kind with right, wrong and no evidence | 10, 10b, 13 | Statements are entered by hand, so the check is as fresh as the last entry |

## 2. Where the findings meet

| Together | Result |
|---|---|
| Recall in parts × matching × commission | Each part is one journal and one trade with equal base value in both legs. It closes the open part of the original first. Commission comes back once, at the end |
| Wrong transfer × return × personal limit | The wrong transfer and the replacement both count in the limits. Returned money closes the payout error, lowers no limit, credits nobody |
| Several instructions × held money | Money on an old instruction is "held" once it is allocated, and "not allocated" before. Both lower the free stock. Reserved room on an account is not money and is in no line |
| Replacement instruction × recall before settlement | The missing part becomes "not yet instructed", so the total stays right |
| Personal limits × locks | Number 7, after the rows of the customer and before the shared counters |
| Treasury payment × acceptance | Both lock the counter of the currency, so the same stock is not used twice |
| Late job × saved evidence | Level and rate come from the publishing history, never from "now" |
| Undone part after a closed day | Counts on the day it is posted. The closed day stays |

## 3. Checks

| Reference checks, run | Result |
|---|---|
| Links, anchors, tables, 10 diagrams | No error |
| Ledger examples balance | 67 examples, none unbalanced. 55 before |
| Matching, supplier and account-room examples from before | Same results |
| Numbers of this correction | All equal. Random: 20,000 recall sequences, 20,000 payouts with wrong transfers and returns, 5,000 requests with changing instructions |

These are small programs outside the repository that recalculate the documents. **They are not application tests.** Parallel use, database locks, crashes and the screens are untested until the pull requests above. There is no application.

**Estimates:** roughly 3 more active hours and 20 M tokens, a guess, mostly in PR 4, 7 and 10. With the 2 hours and 14 M of the last correction that is about 6%, inside the existing range. The plan tables stay as they are. We suggest measuring again after PR 1, 4 and 7.
