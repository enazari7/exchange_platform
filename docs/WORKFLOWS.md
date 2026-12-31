# Workflows

How each service works from start to finish, for the customer and for staff. The business steps, the one-person rule (D-23) and configurable price validity (D-21) are **confirmed**.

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
| 2 | Accepts the quote | Alert in the queue and in Telegram | **Locks price, commission and deadline**, with the evidence |
| 3 | | Claims the request, checks it, picks a company account | Shows only active accounts with room in their limits |
| 4 | Sees bank details, exact amount and reference | | Shows the countdown. Makes sure enough time to pay is left |
| 5 | Pays from own verified account, uploads the receipt | Alert | |
| 6 | | **Opens the bank** and enters what really arrived: amount, account, reference, payer, time | Refuses a bank reference that was used before |
| 7 | | Approves | Credits the wallet **once**, in the same transaction |
| 8 | Gets a receipt and a notice | | Closes the request |

```mermaid
stateDiagram-v2
  [*] --> submitted
  submitted --> under_review: staff open it
  under_review --> awaiting_instructions: accepted
  awaiting_instructions --> awaiting_payment: details sent
  awaiting_payment --> receipt_submitted: receipt uploaded
  receipt_submitted --> awaiting_settlement: checking the bank
  awaiting_payment --> awaiting_settlement: money seen without a receipt
  awaiting_settlement --> approved: only if second approval is on
  approved --> completed: wallet credited
  awaiting_settlement --> completed: approved, wallet credited
  awaiting_payment --> expired: deadline passed
  expired --> awaiting_settlement: found, was paid in time
  expired --> late_payment: found, was paid late
  late_payment --> awaiting_settlement: old price kept, or new price accepted
  late_payment --> rejected: money returned
  awaiting_settlement --> investigation: any doubt
  investigation --> awaiting_settlement: solved
  investigation --> rejected: money returned
  under_review --> rejected
  submitted --> cancelled
  awaiting_payment --> cancelled: customer has not paid
```

## 3. Price validity

Decision **D-21, approved**: how long a price holds is set by administrators, never in code. **Every duration below is an example**, stored as an ordinary setting.

### Two separate times

| | Quote validity | Payment deadline |
|---|---|---|
| Question | How long may the customer think? | How long may the customer take to pay? |
| Runs | From the quote until "Accept" | From "Accept" until the transfer is sent |
| When it ends | The quote is gone. Nothing happened | The request expires. A late payment has its own steps |
| Example | 60 seconds | 60 minutes for currency, 5 minutes for crypto |

**Accepting locks the deal:** price, commission, validity rule and version, and the deadline as a fixed time. New rates and changed settings never touch it. Paying from the wallet reserves the money at once, so only quote validity matters there, and the price stands however long staff take.

**Staff delay is not the customer's problem.** The rule also holds a **minimum time to pay** after payment details are sent (example 30 minutes) and a **longest total hold** (example 2 hours). If details come late, the deadline moves by itself to give the minimum time. If the longest hold would be passed, no details are sent, and the customer is offered a new price first. All three values are stored at acceptance, shown to the customer, and every move is recorded.

### Rules

A rule has conditions and times. It uses the same [order as commissions](COMMISSIONS.md#4-which-rule-applies), in the same code.

1. **Who:** this customer, then price level (VIP and partner are levels), then everyone.
2. **What:** pair, then currency, then any.
3. **Service:** a rule for this service comes before a rule for all services.
4. **Amount range:** the range that contains the amount. The lower end is included, the upper end is not. Overlapping ranges are refused. Ranges use the [same amount](COMMISSIONS.md#3-what-is-measured-by-service) as commissions. An amount in no range goes to the next rule in the order.
5. **Nothing found:** the global default, which must exist. Without one, quotes are refused.

One rule is used as a whole. It may give different times for different market conditions. An empty one uses the normal time.

| Condition, first match wins | Comes from |
|---|---|
| Volatile | Switched on by a person until a chosen time, or automatically when the price moved more than a set percent within a set time |
| Holiday or special day, chosen weekdays, market closed | The [market calendar](RATES-AND-TELEGRAM.md#refresh-schedules) |
| Normal | Market open |

In volatile conditions a rule can also say "no new quotes".

### What administrators can do

| Action | Effect |
|---|---|
| Preview | Choose customer or level, service, pair, amount and moment. Shows the rule, why it won, and the resulting times |
| Extend one deadline | Before it ends, with reason, inside a limit set by the owner. The customer is told. A deadline is **never shortened** |
| Stop new quotes | For a pair, service or level, until a chosen time. Accepted deals continue |
| History | Versions, author and restore, like every [setting](ADMIN-CONFIGURATION.md) |

**The customer sees** a countdown from the server's clock and the exact end time, a reminder before the deadline (time is a setting), and a notice when it ended, saying what to do if they already paid.

### Was it paid in time?

What counts is when the customer **sent** the transfer according to the bank, not when the receipt was uploaded or staff looked. If the bank shows no sending time, staff check the customer's bank confirmation and record what they relied on. A receipt picture alone is not enough. The money may arrive later, up to a set number of working days (example 3).

### Late payment

The money is recorded but **not credited**. Staff choose one:

| Choice | Needs |
|---|---|
| Keep the old price | Permission and a reason |
| Offer a new price | **The customer accepts it.** The offer has its own quote validity and can be repeated |
| Return the money | Staff, or the customer's choice |

No answer is never a yes. The request stays open with reminders until the customer or staff decide.

### Amount differs, or rates stop

- **Too little:** wait for the rest until the deadline, or exchange what arrived if the customer agrees, or return it.
- **Too much:** exchange the agreed amount. The rest is credited in the currency paid, or returned.
- **The rate source stops:** accepted deals stand. New quotes pause.

**What this costs:** the company carries the price risk until the deadline plus the bank's time. Shorter times for volatile pairs, wider margins and a limit on the total amount held at locked prices keep it small.

## 4. Payment problems

| Case | What happens |
|---|---|
| Payer is another person or account | Nothing credited. Goes to investigation, then compliance decides on a return |
| Same receipt or bank reference twice | Refused by the database. The first request is shown |
| Paid before the deadline, seen later | The agreed price stands, however long the check takes |
| Paid after the deadline | [Late payment](#late-payment) |
| Money arrives after cancellation, or fits no request | Kept as **unmatched money** in the ledger. Staff link it to a new request or return it |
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
| From the wallet | The amount is reserved when the quote is accepted |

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
