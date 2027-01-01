# Money movements

Every way money moves, with balanced entries. Answers the FIRST review findings P1-01, P1-04 and P2-03. Amounts are samples. The rules are proposals inside the baseline (D-16). The right to take money back from a wallet needs contract terms cleared by counsel (D-6).

## 1. Accounts

| Account | What it is | Balance |
|---|---|---|
| Company bank | Money in one of our bank accounts, one account each | Ours |
| Received, not allocated | Money that arrived and is not yet linked | We owe it to someone |
| Held for request | Linked to a request, not yet exchanged | We owe the customer |
| Wallet, available and reserved | The customer's balance. **Never below zero** | We owe the customer |
| Refund payable | Money we decided to send back | We owe the payer |
| **Customer debt** | What a customer owes us after a recall | The customer owes us. Never below zero |
| **Payout error** | Money sent wrongly by us, being recovered | Someone owes us |
| Currency position | Where two currencies meet | Ours |
| Supplier, cashbox, coin stock, own money on its way, opening balance, owner capital | The company's [own treasury](TREASURY-AND-PNL.md#6-ledger-entries) | Ours |
| Commission income, bank costs, rounding, **bad debt loss** | Income and expense | Ours |

Debit raises what we own or are owed. Credit raises what we owe or earn. Each journal sums to zero per currency.

**A debt never hides inside a wallet.** A customer can have 0 in the wallet and owe 43,770 TRY. Reports show both numbers apart and never subtract one from the other.

## 2. Bank transactions and allocation

One line on a bank statement is one **bank transaction**. It is recorded once and never edited. A request, refund or recall takes money from it by **allocation**.

| Record | Holds | Rules |
|---|---|---|
| `bank_transactions` | Company account, direction, bank transaction ID, amount, booking time, sending time and its basis, payer or payee account, evidence, who recorded it | Unique on company account, direction and bank ID. Not updatable |
| `payment_allocations` | Bank transaction, target (request **and payment instruction**, wallet, refund, debt), amount, journal | Allocated total can never exceed the transaction. Checked under a lock on the transaction, with a database check |
| `payouts` | Kind (withdrawal, refund, crypto delivery), amount, locked destination | One open attempt at a time |
| `payout_attempts` | Attempt ID, number, amount, person, start, result, proof | Never edited after its result. [Rules](WORKFLOWS.md#payout-attempts) |

**Bank without a usable ID, or one that repeats IDs:** the identity is then account, direction, booking date, amount, other party and the line on the statement. If a real second transfer looks the same, a person confirms it with the statement line, a reason and a fresh sign-in, and the owners are alerted. Without that it is refused as a duplicate.

**Wrong entry by staff:** a transaction with no allocation is cancelled by a full reversal, and its ID becomes usable again for the correct entry. With allocations, those are undone first.

### Normal purchase: 1,000 USD for 43,770 TRY

Staff press one button. All steps are written in one database transaction.

| Step | Account | Debit | Credit |
|---|---|---|---|
| Recorded | Company bank, TRY | 43,770.00 | |
| | Received, not allocated, TRY | | 43,770.00 |
| Allocated | Received, not allocated, TRY | 43,770.00 | |
| | Held for request, TRY | | 43,770.00 |
| Settled | Held for request, TRY | 43,770.00 | |
| | Currency position, TRY | | 43,770.00 |
| | Currency position, USD | 1,000.00 | |
| | Wallet, available, USD | | 1,000.00 |

Screens show the net effect: bank up, wallet up.

### Two transfers, one request

20,000 arrives, then 23,770. Each is its own bank transaction and allocation. The request settles once, when the full amount is held.

| Step | Account | Debit | Credit |
|---|---|---|---|
| First arrives | Company bank, TRY | 20,000.00 | |
| | Received, not allocated, TRY | | 20,000.00 |
| Allocated | Received, not allocated, TRY | 20,000.00 | |
| | Held for request, TRY | | 20,000.00 |
| Second arrives | Company bank, TRY | 23,770.00 | |
| | Received, not allocated, TRY | | 23,770.00 |
| Allocated | Received, not allocated, TRY | 23,770.00 | |
| | Held for request, TRY | | 23,770.00 |

Then "Settled" as above. The agreed price needs the **full** amount sent before the deadline.

### One request, two company accounts

[The example of 117,000,000 toman](WORKFLOWS.md#payment-instructions), in rial. The customer buys 20,800 TRY.

| Step | Account | Debit | Credit |
|---|---|---|---|
| A arrives | Company bank 1, IRR | 600,000,000 | |
| | Received, not allocated, IRR | | 600,000,000 |
| Allocated to A | Received, not allocated, IRR | 600,000,000 | |
| | Held for request, IRR | | 600,000,000 |
| B arrives | Company bank 2, IRR | 570,000,000 | |
| | Received, not allocated, IRR | | 570,000,000 |
| Allocated to B | Received, not allocated, IRR | 570,000,000 | |
| | Held for request, IRR | | 570,000,000 |
| Settled, once | Held for request, IRR | 1,170,000,000 | |
| | Currency position, IRR | | 1,170,000,000 |
| | Currency position, TRY | 20,800.00 | |
| | Wallet, available, TRY | | 20,800.00 |

If B never comes, the 600,000,000 stays held until the customer accepts new terms or it is refunded:

| Step | Account | Debit | Credit |
|---|---|---|---|
| Refund of A decided | Held for request, IRR | 600,000,000 | |
| | Refund payable, IRR | | 600,000,000 |

**Database rules:** allocations to one instruction never exceed its amount, allocations to a request never exceed its total, the sum of valid instructions equals the total at every commit, and one bank transaction is one row whichever instruction it pays.

### Partial payment

20,000 arrives and nothing more. It stays in "Held for request". Nothing is exchanged until one of these happens: the rest arrives in time, the customer accepts [new terms](WORKFLOWS.md#terms-and-proposals) for a smaller amount, or it is refunded.

The customer accepts 456.93 USD at the agreed 43.77. That costs 19,999.83 TRY before commission, so a sample commission of 100 TRY changes the result. The proposal therefore offers 454.65 USD: 19,900.04 TRY, rounded up, plus 100.00 commission is more than 20,000. The system finds the largest amount that fits: **454.64 USD**, price 19,899.60, commission 100.00, total 19,999.60. The remaining 0.40 goes to the TRY wallet.

| Account | Debit | Credit |
|---|---|---|
| Held for request, TRY | 20,000.00 | |
| Currency position, TRY | | 19,899.60 |
| Commission income, TRY | | 100.00 |
| Wallet, available, TRY | | 0.40 |
| Currency position, USD | 454.64 | |
| Wallet, available, USD | | 454.64 |

### Overpayment

45,000 arrives for 43,770. Only 43,770 is allocated to the request. The other 1,230 stays "not allocated" until the customer chooses the wallet or a refund. No second commission.

| Customer chooses | Account | Debit | Credit |
|---|---|---|---|
| Wallet | Received, not allocated, TRY | 1,230.00 | |
| | Wallet, available, TRY | | 1,230.00 |

### Other cases

| Case | Entries | Then |
|---|---|---|
| Sent to a **different company account** of ours | Recorded on the account where it really arrived. The request keeps the assigned one too | Same currency: allocated after staff confirm. Other currency: stays not allocated, then new terms or refund |
| **Unmatched** | Recorded, stays in "Received, not allocated" | Linked to a request, credited to the wallet with the customer's agreement, or refunded. Age is shown and alerted. It never becomes income by itself. Counsel sets the rule for money nobody claims |
| **Late** | Allocated to "Held for request" and stops there | [Late payment](WORKFLOWS.md#late-payment): old price kept, new terms accepted, or refund |
| **Same bank reference again** | None. The first record is shown | Nothing, or the confirmation described above |
| Payer is **another person** | Recorded, not allocated | Compliance decides before any refund |

## 3. Refunds

A refund is a payout with its own life. It uses the same attempts, claim, uncertain state and proof as a withdrawal, so nothing about it is easier to send twice.

```mermaid
stateDiagram-v2
  [*] --> decided: amount moved to refund payable
  decided --> approved
  decided --> withdrawn: decision reversed, nothing sent
  approved --> sending: attempt started
  sending --> sent: reference recorded
  sending --> uncertain: any doubt
  uncertain --> sent: proven sent
  uncertain --> approved: proven not sent
  sent --> completed: seen on our statement
  sent --> uncertain: not on the statement in time
  completed --> returned: bank sent it back
  returned --> approved: corrected destination, new attempt
```

| Step | Account | Debit | Credit |
|---|---|---|---|
| Decided | Received, not allocated, TRY | 1,230.00 | |
| | Refund payable, TRY | | 1,230.00 |
| Completed | Refund payable, TRY | 1,230.00 | |
| | Company bank, TRY | | 1,230.00 |
| Bank cost, ours | Bank costs, TRY | 15.00 | |
| | Company bank, TRY | | 15.00 |

- A refund of held money starts from "Held for request" instead.
- **Destination:** the account the money came from. Any other needs a compliance decision with a reason.
- Refunds of one bank transaction can never exceed what is still unspent from it.
- While a refund is uncertain, the debt to the payer stays in "Refund payable" and no second attempt can start.
- Returned by the bank: the money comes in as a new bank transaction and goes back to "Refund payable".

## 4. When a bank takes money back

Two events that must not be confused:

| Event | What we do |
|---|---|
| **Notice.** The bank asks or warns. No money has moved | Open a case. Restrict the customer. No ledger entry |
| **Debit.** The bank has taken the money | Record the outgoing bank transaction and book the debt, at once and in full |

**Always the same two parts:** first the bank's debit becomes a customer debt. Then the debt is recovered from what the customer still has. History is not edited, and no wallet goes below zero.

Part 1, in every example below. The customer bought 1,000 USD for 43,770 TRY.

| Account | Debit | Credit |
|---|---|---|
| Customer debt, TRY | 43,770.00 | |
| Company bank, TRY | | 43,770.00 |

### A. Enough money left: 1,000 USD still available

The purchase is undone at its **original** price, because the recalled money paid for exactly this purchase. The company carries any price change.

| Account | Debit | Credit |
|---|---|---|
| Wallet, available, USD | 1,000.00 | |
| Currency position, USD | | 1,000.00 |
| Currency position, TRY | 43,770.00 | |
| Customer debt, TRY | | 43,770.00 |

Debt: 0. If a commission was charged, it is given back in the same journal: debit commission income, credit customer debt.

### B. Not enough left: 400 USD available

| Account | Debit | Credit |
|---|---|---|
| Wallet, available, USD | 400.00 | |
| Currency position, USD | | 400.00 |
| Currency position, TRY | 17,508.00 | |
| Customer debt, TRY | | 17,508.00 |

Debt: **26,262.00 TRY**, visible and followed up.

### C. The money was converted afterwards

The customer had **deposited** 43,770 TRY and later converted it to 1,000 USD. The conversion was a separate, valid deal and stays. The debt is recovered by a new exchange at **today's** price for this customer, sample 43.24.

| Account | Debit | Credit |
|---|---|---|
| Wallet, available, USD | 1,000.00 | |
| Currency position, USD | | 1,000.00 |
| Currency position, TRY | 43,240.00 | |
| Customer debt, TRY | | 43,240.00 |

Debt: **530.00 TRY**. No commission on a recovery. If TRY is available, it is used first: debit wallet, credit customer debt.

### D. Already withdrawn

Nothing is left, so only part 1 is written. Debt: **43,770.00 TRY**. The withdrawal stays as it was. If the customer pays later:

| Step | Account | Debit | Credit |
|---|---|---|---|
| Arrives | Company bank, TRY | 5,000.00 | |
| | Received, not allocated, TRY | | 5,000.00 |
| Allocated to the debt | Received, not allocated, TRY | 5,000.00 | |
| | Customer debt, TRY | | 5,000.00 |

### E. The money is reserved for another request

| That request is | Then |
|---|---|
| Not yet being sent | It is cancelled, the reservation is released, and A or B follows in the **same** transaction |
| Sending, sent or uncertain | The reservation is not touched. The payout is resolved first. Proven not sent: as above. Sent: as D |

| Step | Account | Debit | Credit |
|---|---|---|---|
| Released | Wallet, reserved, USD | 1,000.00 | |
| | Wallet, available, USD | | 1,000.00 |
| Recovered | Wallet, available, USD | 1,000.00 | |
| | Currency position, USD | | 1,000.00 |
| | Currency position, TRY | 43,770.00 | |
| | Customer debt, TRY | | 43,770.00 |

### F. Partial recall: 10,000 of 43,770 TRY

| Step | Account | Debit | Credit |
|---|---|---|---|
| Debit | Customer debt, TRY | 10,000.00 | |
| | Company bank, TRY | | 10,000.00 |
| Recovered | Wallet, available, USD | 228.46 | |
| | Currency position, USD | | 228.46 |
| | Currency position, TRY | 9,999.69 | |
| | Customer debt, TRY | | 9,999.69 |
| Remainder | Rounding, TRY | 0.31 | |
| | Customer debt, TRY | | 0.31 |

228.46 USD at 43.77 is 9,999.69 TRY. We round down what we take. The commission of the original deal stays, because the deal still stands for the rest.

### G. The same recall is reported again

| What comes | Result |
|---|---|
| Same bank transaction ID | The existing case is shown. No entry |
| Second notice about the same payment | Added to the same case. No entry |
| A second **debit** for the same payment | Recorded, because the bank really took it. Customer debt is only booked up to the original amount. Anything above goes to "Payout error" and is claimed from the bank |

### Recalled before it was credited, or given back

- Not yet allocated: debit "Received, not allocated", credit bank. Held: debit "Held for request". No debt arises.
- The bank gives the money back: it comes in as a new bank transaction and lowers the debt. What exceeds the debt goes to the wallet.

## 5. Restriction, recovery and write-off

**At the first notice or debit the system itself stops** new quotes, conversions, withdrawals and crypto deliveries for this customer. Sign-in, history and paying a debt still work. Money that arrives is recorded and can be credited, but cannot leave.

| Action | Who | Needs |
|---|---|---|
| Record notice or debit | Operations, finance | Bank evidence |
| Recover from the wallet (A, B, C, E) | Finance | Fresh sign-in, preview of the entries, contract terms that allow it |
| Agree on later payment | Finance | Written note, dates |
| Lift the restriction | Finance when the debt is zero, otherwise an owner | Fresh sign-in, reason |
| **Write off a debt** | **An owner** | Fresh sign-in, reason, evidence. Alert to all owners. Two people if that approval rule is on |

| Write-off of 530.00 TRY | Debit | Credit |
|---|---|---|
| Bad debt loss, TRY | 530.00 | |
| Customer debt, TRY | | 530.00 |

A written-off debt stays in the customer's record. A later payment is income against the same loss account. The customer is told what happened, except where compliance rules forbid it.

## 6. Payouts that go wrong

Money sent wrongly by us is **our** problem. The customer's reservation stays until the right amount has reached the right account.

| Case | Account | Debit | Credit |
|---|---|---|---|
| Completed correctly, 1,000 USD | Wallet, reserved, USD | 1,000.00 | |
| | Company bank, USD | | 1,000.00 |
| Only 900 was sent | Wallet, reserved, USD | 900.00 | |
| | Company bank, USD | | 900.00 |
| 1,100 was sent | Wallet, reserved, USD | 1,000.00 | |
| | Payout error, USD | 100.00 | |
| | Company bank, USD | | 1,100.00 |
| Sent to the wrong account | Payout error, USD | 1,000.00 | |
| | Company bank, USD | | 1,000.00 |
| Bank returns it **after completion** | Company bank, USD | 1,000.00 | |
| | Received, not allocated, USD | | 1,000.00 |
| Then credited | Received, not allocated, USD | 1,000.00 | |
| | Wallet, available, USD | | 1,000.00 |

- Too little: the other 100 needs a new attempt.
- Wrong account: a new attempt needs an owner, because money leaves twice.
- Returned: credited to the wallet, never sent again automatically. If the bank kept a cost, staff decide who carries it, as its own line. Returns can never add up to more than the payout.
- A payout error ends when the money comes back, or an owner writes it off.
- Crypto delivered wrongly cannot come back. The customer's money stays reserved, an incident opens, and an owner decides.

## 7. Corrections

| Rule | Detail |
|---|---|
| **Full reversal only** | A journal can be reversed once, completely. The database allows one reversal for each journal |
| **No partial reversal** | A partial recall, refund or return is a **new** kind of journal that names the original. A running total under lock keeps the sum of such journals within the original amount |
| Reversal refused | When later journals already build on it. Those are undone first, or the steps in section 4 are used |
| Reversal of a reversal | Not possible. The correct entry is posted again |

## 8. Database transactions and locks

One command is one database transaction. It never waits for a bank, email or Telegram while it holds locks.

**Isolation:** PostgreSQL "read committed" with explicit row locks. Database checks are the second line of defence. "Serializable" is not needed, because every total we rely on lives in a row that is locked before it is read.

**Locks are always taken in this order.** Several rows of one kind are locked by ascending ID.

| # | Row | Protects |
|---|---|---|
| 1 | Idempotency key | The same command twice |
| 2 | Customer | All money commands of one customer, and restrictions |
| 3 | Request, then its proposal or payout | State, terms, attempts |
| 4 | Bank transaction | Allocation |
| 5 | Supplier deal | Its completed part |
| 6 | Room on company accounts | [Reservations and real use](WORKFLOWS.md#room-on-a-receiving-account) |
| 7 | Exposure counters: customer, pair or currency, service and level, company | [Limits](WORKFLOWS.md#10-exposure-limits) |
| 8 | Ledger accounts | Balances |
| 9 | Matching book of a currency | [Matching](TREASURY-AND-PNL.md#2-how-matching-works) |

Rules, restriction, approval and permission are read **after** the locks. Audit and outbox rows are written last.

**Retry:** only after a deadlock or serialization error, at most three times with a short random wait, as the whole command with the same ID. After that the person sees "try again", and nothing has changed. A check that fails is never retried.

**A reservation ends once**, as used or released, by the command that posts its journal. Used and released amounts together equal the reserved amount.

**Capacity:** the company counter lets one acceptance pass at a time. We expect that to be far above the need. The load test before real money must show it.
