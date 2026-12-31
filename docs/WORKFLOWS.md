# Workflows

How each service works from start to finish, for the customer and for staff. The business steps and the one-person rule (D-23) are **confirmed**. The price policy (D-21) is proposed.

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
| 1 | Sees own price, chooses currency and amount | | Calculates price, commission and total |
| 2 | Submits | Alert in the queue and in Telegram | Stores the price and its evidence |
| 3 | | Claims the request, checks it, picks a company account | Shows only active accounts with room in their limits |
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
  awaiting_settlement --> approved: only if second approval is on
  approved --> completed: wallet credited
  awaiting_settlement --> completed: approved, wallet credited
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

1. The customer picks both currencies and the amount, and sees the rate, commission and result.
2. On submission the source amount moves from **available** to **reserved**.
3. Staff get an alert and approve.
4. One transaction takes the reserved money, credits the other currency and records the commission.
5. Refused or cancelled: the whole amount returns to available.

Automatic approval below a limit is a later switch. The engine is the same.

## 6. Withdrawing

```mermaid
stateDiagram-v2
  [*] --> submitted: amount reserved
  submitted --> approved: checks passed
  submitted --> rejected: amount released
  submitted --> cancelled: by customer, amount released
  approved --> sending: claimed, transfer is about to start
  sending --> sent: reference and proof recorded
  sending --> uncertain: any doubt
  uncertain --> sent: proven sent
  uncertain --> approved: proven not sent, with evidence
  sent --> completed: confirmed, wallet debited
  sent --> returned: bank sent it back
  returned --> rejected: amount released
```

- Only to a verified account in the customer's own name.
- Staff press "I am starting the transfer" **before** they open the bank. From then on nobody else can start it, and this claim never expires, because the money may have left.
- One person may approve and send. If they did not send after all, they close it as "not sent" with a reason and a fresh sign-in, after looking at the bank statement.
- The reserved amount is **not** released while the result is unknown.
- The final debit and the "completed" state are written together.

## 7. Buying crypto

The customer picks coin, network and amount, and enters an external address. The system checks the address format for that network and warns that mistakes are final.

| Way to pay | Before delivery |
|---|---|
| Bank transfer | Sections 2 to 4 apply. When the money is confirmed it is **reserved** for this request |
| From the wallet | The amount is reserved at submission |

From there both are the same: approve, claim, send **outside the platform**, record the transaction reference, check it on a public explorer, close. One person may do all of it. States are those of a withdrawal.

| Danger | Protection |
|---|---|
| Two people send | One claim per request, enforced by the database |
| Sent twice after an error | After a claim the only buttons are "Record as sent" and "I am not sure". There is no "send again" |
| Same transaction for two requests | Network and transaction reference are unique |
| Address changed | Locked. The approval stores a fingerprint of address, network and amount |
| One dishonest person | Fresh sign-in, full history, alert to the owners, daily check. Software cannot prevent this fully with one person. [Remaining risks](SECURITY.md#9-one-person-operation) |

**What software cannot do:** stop someone from sending twice from an external wallet. That wallet needs its own limits, allowed addresses and a daily check. The company's own coins need a written safekeeping rule before real money.

There are no customer crypto balances, deposit addresses or keys in the platform.

## 8. Who may do what

**One authorised person can finish an ordinary request.** "Fresh sign-in" means the second factor is asked for again, unless it was given in the last few minutes.

| Action | Needs |
|---|---|
| Review, send payment details, settle a payment, approve a conversion | 1 person with the permission |
| Withdrawal, crypto delivery, uncertain payout | 1 person, fresh sign-in, claim before sending |
| Prices, commissions, sources, other business settings | 1 person, preview. Fresh sign-in to publish |
| Company bank account | 1 person, fresh sign-in, reason. All owners are alerted at once |
| Ledger correction | 1 person with the finance permission, fresh sign-in, reason and evidence. All owners are alerted |
| Staff role | An owner, fresh sign-in. Nobody changes their own role, and the last owner cannot be removed |
| Pause a service | Anyone authorised, at once. Resuming needs a fresh sign-in |

**Second approval later.** Each action has an approval rule: one person, or two, with an optional amount above which two are needed. Everything starts at one. The service already asks this rule before it acts, so switching it on changes no code. Fresh sign-in, claims, limits and history cannot be switched off. Once a rule asks for two people, turning it off needs two.

### Claiming a request

| | Working on it | Sending money |
|---|---|---|
| Starts | "Take this request", or assigned by a colleague | "I am starting the transfer" |
| Others see | Name and time. They can read but not act | The same, marked as sending |
| Ends | Released, finished, or after 15 minutes without activity (a setting) | **Only** with "sent", "not sure" or a proven "not sent" |
| Takeover | A person with that permission, recorded, and the first person is told | Not possible. Someone else can only resolve an uncertain payout |

A claim is a courtesy that prevents double work. **The database is what prevents double money:** one active payout per request, one ledger journal per request and step, and a state that changes only once.

## 9. Website and Telegram at the same moment

Today Telegram only alerts. The design already covers later approval from both places:

1. Both send the same command to the same service, with the staff member's own identity.
2. The service locks the request and checks its state and the person's permission.
3. If a colleague holds the request, the answer is "being handled by …". Otherwise the first one wins, and the second gets "already completed by …". Nothing changes.
4. The ledger has a unique key per request and step, so a second credit is impossible even if the check above had a fault.

The test for this starts with PR 7, long before Telegram approval exists.
