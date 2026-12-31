# Workflows

How each service works from start to finish, for the customer and for staff. The business steps are **confirmed**. The price policy (D-21) and the second-person rule (D-23) are proposed.

## 1. Rules shared by every request

- One request number, one state, one history, for the website, the admin and later Telegram.
- Each change is a **command** with a unique ID, checked and carried out in one database transaction. The same service handles every channel.
- Terms are locked after submission. To change an amount or address, cancel and start again.
- The system reminds staff about old requests. It never decides about money by itself.
- "I am not sure" is always an answer. It stops the request until someone finds evidence.

## 2. Buying currency, and deposits

A deposit is the same flow without an exchange: the currency paid is the currency credited.

| Step | Customer | Staff | System |
|---|---|---|---|
| 1 | Sees own price, chooses currency and amount | | Calculates price, fee and total |
| 2 | Submits | Alert in the queue and in Telegram | Stores the price and its evidence |
| 3 | | Checks the request, picks a company account | Shows only active accounts with room in their limits |
| 4 | Sees bank details, exact amount and reference | | Locks the final price, starts the payment window |
| 5 | Pays from own verified account, uploads the receipt | Alert | |
| 6 | | **Opens the bank** and enters what really arrived: amount, account, reference, payer, time | Refuses a bank reference that was used before |
| 7 | | Approves | Credits the wallet **once**, in the same transaction |
| 8 | Gets a receipt and a notice | | Closes the request |

```mermaid
stateDiagram-v2
  [*] --> submitted
  submitted --> under_review: staff open it
  under_review --> awaiting_instructions: accepted
  awaiting_instructions --> awaiting_payment: details sent, price locked
  awaiting_payment --> receipt_submitted: receipt uploaded
  receipt_submitted --> awaiting_settlement: checking the bank
  awaiting_payment --> awaiting_settlement: money seen without a receipt
  awaiting_settlement --> approved: second person needed
  approved --> completed: wallet credited
  awaiting_settlement --> completed: within one-person limit
  awaiting_payment --> expired: window ended
  awaiting_settlement --> investigation: any doubt
  investigation --> awaiting_settlement: solved
  investigation --> rejected: money returned
  under_review --> rejected
  submitted --> cancelled
  awaiting_payment --> cancelled: customer has not paid
```

## 3. Price policy, for approval

This is decision **D-21**. The times are settings per currency.

1. **The price at submission is a guide.** The page says so.
2. **The price becomes final when payment details are sent.** If it differs from the price at submission, the customer sees the new one before paying.
3. **It is held for 60 minutes.** What counts is when the customer **sent** the transfer according to the bank, not when the receipt was uploaded. The money may arrive up to 3 working days later.
4. **Paid late:** inside a small tolerance (suggested 0.5%), the old price stands. Otherwise the customer chooses the new price or a refund.
5. **Paid too little:** wait for the rest within the window, or convert what arrived if the customer agrees, or refund.
6. **Paid too much:** convert the agreed amount. The rest is credited in the currency paid, or returned.
7. **If the rate source stops** after the price is locked, the locked price stands. New requests pause.

**Strongest argument against:** the company carries the price risk for an hour plus bank time. The answer is a wider margin or shorter window for volatile currencies, and a limit on the total amount held at locked prices.

**Paid from the wallet** (conversion, crypto): the money is already here, so the price is final at submission and the quote lasts 60 seconds.

## 4. Payment problems

| Case | What happens |
|---|---|
| Payer is another person or account | Nothing credited. Goes to investigation, then compliance decides on a return |
| Same receipt or bank reference twice | Refused by the database. The first request is shown |
| Money arrives after expiry or cancellation | Kept as **unmatched money** in the ledger. Staff link it to a new request or return it |
| Sent to a different company account than assigned | Both accounts are recorded, and staff confirm |
| Receipt but no money | Stays in "awaiting settlement". Reminder after a set time |
| Money without a receipt | Can be settled. The receipt only helps |
| Bank takes the money back later | Reversal entry, wallet blocked for that amount, alert. Never a silent change |

## 5. Converting between wallets

1. The customer picks both currencies and the amount, and sees the rate, fee and result.
2. On submission the source amount moves from **available** to **reserved**.
3. Staff get an alert and approve.
4. One transaction takes the reserved money, credits the other currency and records the fee.
5. Refused or cancelled: the whole amount returns to available.

Automatic approval below a limit is a later switch. The engine is the same.

## 6. Withdrawing

```mermaid
stateDiagram-v2
  [*] --> submitted: amount reserved
  submitted --> approved: checks passed
  submitted --> rejected: amount released
  submitted --> cancelled: by customer, amount released
  approved --> sending: one person claims it
  sending --> sent: reference and proof recorded
  sending --> uncertain: any doubt
  uncertain --> sent: proven sent
  uncertain --> approved: proven not sent, by a second person
  sent --> completed: confirmed, wallet debited
  sent --> returned: bank sent it back
  returned --> rejected: amount released
```

- Only to a verified account in the customer's own name.
- Staff claim the payout **before** sending. A claim does not expire by itself, because the money may have left.
- The reserved amount is **not** released while the result is unknown.
- The final debit and the "completed" state are written together.

## 7. Buying crypto

The customer picks coin, network and amount, and enters an external address. The system checks the address format for that network and warns that mistakes are final.

| Way to pay | Before delivery |
|---|---|
| Bank transfer | Sections 2 to 4 apply. When the money is confirmed it is **reserved** for this request |
| From the wallet | The amount is reserved at submission |

From there both are the same: approve, one person claims, sends **outside the platform**, records the transaction reference, another person checks it on a public explorer and closes. States are those of a withdrawal.

| Danger | Protection |
|---|---|
| Two people send | One claim per request, enforced by the database |
| Sent twice after an error | After a claim the only buttons are "Record as sent" and "I am not sure". There is no "send again" |
| Same transaction for two requests | Network and transaction reference are unique |
| Address changed | Locked. The approval stores a fingerprint of address, network and amount |
| One dishonest person | The approver does not send, and the sender does not close |

**What software cannot do:** stop someone from sending twice from an external wallet. That wallet needs its own second approval, limits and a daily check. The company's own coins need a written safekeeping rule before real money.

There are no customer crypto balances, deposit addresses or keys in the platform.

## 8. Who may do what

| Action | People |
|---|---|
| Settle a payment or approve a conversion, below the limit | 1 |
| The same above the limit | 2 |
| Withdrawal, crypto delivery | 2: approve, send. Crypto also needs a check by someone who did not send |
| Solve an uncertain payout | 2 |
| Ledger correction, prices, company account, role | 2 |
| Pause a service | 1. Resuming needs 2 |

Limits are settings per currency (D-23). Nobody approves their own work.

## 9. Website and Telegram at the same moment

Today Telegram only alerts. The design already covers later approval from both places:

1. Both send the same command to the same service, with the staff member's own identity.
2. The service locks the request and checks its state and the person's permission.
3. The first one wins. The second gets "already completed by …" and nothing changes.
4. The ledger has a unique key per request and step, so a second credit is impossible even if the check above had a fault.

The test for this starts with PR 7, long before Telegram approval exists.
