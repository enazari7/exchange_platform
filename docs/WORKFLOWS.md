# Workflows

How each service works from start to finish, for the customer and for staff. The business steps, the one-person rule (D-23) and configurable price validity (D-21) are **confirmed**.

## 1. Rules shared by every request

- One request number, one state, one history, for the website, the admin and later Telegram.
- Each change is a **command** with a unique ID, checked and carried out in one database transaction. The same service handles every channel.
- Accepted terms are never edited. A price or amount can change only through a new [proposal the customer accepts](#terms-and-proposals). A crypto address or bank account never changes: cancel and start again.
- The system reminds staff about old requests. It never decides about money by itself.
- "I am not sure" is always an answer. It stops the request until someone finds evidence.

## 2. Buying currency, and deposits

A deposit is the same flow without an exchange: the currency paid is the currency credited.

| Step | Customer | Staff | System |
|---|---|---|---|
| 1 | Sees own price, chooses currency and amount. Or asks, or staff start it: [enquiries](OPERATIONS.md#1-enquiries-one-door-for-manual-prices-and-staff-created-requests) | | Calculates price, commission and total |
| 2 | Accepts the quote | Alert in the queue and in Telegram | **Locks price, commission and deadline**, with the evidence |
| 3 | | Claims the request, checks it, assigns **one or several** [payment instructions](#payment-instructions) | Shows only active accounts with room in their limits. Refuses a sum that differs from the total |
| 4 | Sees for each instruction the bank details, exact amount and reference | | Shows the countdown. Makes sure enough time to pay is left |
| 5 | Pays from own verified account, uploads the receipt | Alert | |
| 6 | | **Opens the bank** and enters what really arrived: amount, account, reference, payer, **time sent and time booked** | Refuses a [bank transaction](LEDGER.md#2-bank-transactions-and-allocation) that was recorded before |
| 7 | | Approves | Credits the wallet **once**, in the same transaction |
| 8 | Gets a receipt and a notice | | Closes the request |

```mermaid
stateDiagram-v2
  [*] --> submitted
  submitted --> under_review: staff open it
  under_review --> awaiting_instructions: accepted
  awaiting_instructions --> awaiting_payment: details sent
  awaiting_instructions --> cancelled: by customer, or hold ended and new terms declined
  awaiting_payment --> receipt_submitted: receipt uploaded
  receipt_submitted --> awaiting_settlement: checking the bank
  awaiting_payment --> awaiting_settlement: money seen without a receipt
  awaiting_settlement --> approved: only if second approval is on
  approved --> completed: wallet credited
  awaiting_settlement --> completed: approved, wallet credited
  awaiting_payment --> overdue: deadline passed, money may be on its way
  receipt_submitted --> overdue: deadline passed, nothing found yet
  overdue --> awaiting_settlement: found, sent in time
  overdue --> late_payment: found, sent late
  overdue --> closed_unpaid: transit period over, bank checked
  closed_unpaid --> awaiting_settlement: found later, but sent and booked in time
  closed_unpaid --> late_payment: booked after the transit period
  late_payment --> awaiting_settlement: old price kept, or new terms accepted
  late_payment --> rejected: refund decided
  awaiting_settlement --> investigation: any doubt
  investigation --> awaiting_settlement: solved
  investigation --> rejected: money returned
  under_review --> rejected
  submitted --> cancelled
  awaiting_payment --> cancelled: customer has not paid
```

A request waits with part of the money in "awaiting settlement". "Rejected", "cancelled" and "completed" are final. Money that turns up afterwards is [unmatched](LEDGER.md#other-cases), and a completed request is only followed by [new entries](LEDGER.md#4-when-a-bank-takes-money-back).

### Payment instructions

A request is paid to one or several of our accounts. Example: 20,800 TRY at 5,625 toman cost **117,000,000 toman**.

| Instruction | Account | Amount | Reference |
|---|---|---|---|
| A | Company account 1 | 60,000,000 | PX-2060-A |
| B | Company account 2 | 57,000,000 | PX-2060-B |
| **Sum** | | **117,000,000** | |

**The price, commission, deadline and settlement belong to the request, not to an instruction.** There is one commission and one credit, when the full amount is held.

| Point | Rule |
|---|---|
| Sum | Allocated money + what is still open = the total. [Exactly](#what-an-instruction-counts). The server refuses anything else |
| Number | One is normal. The most allowed is a setting, example 4 |
| Account | Active, verified, same currency, [room](#room-on-a-receiving-account) in its daily and monthly limit |
| Shown to the customer | Only fields that are filled in, valid and marked for customers: holder, bank, country, currency, account number, card number, IBAN or Sheba, text in the customer's language. Nothing empty, no internal note |
| Receipts | Each instruction has its own. A receipt for A never marks B as paid |
| Status | Draft, sent, receipt uploaded, partly received, received, withdrawn, replaced. **It follows the recorded bank transactions.** Nobody sets "received" by hand |

**A sent instruction is never edited.** To change it, staff withdraw it and send a new version. This is possible only while nothing arrived and the customer has not stated "paid". The customer gets a notice that cannot be switched off, and the old details are crossed out. Money that still arrives on the old account is recorded and can be allocated, see [below](#money-on-an-old-or-another-account).

| Case | What happens |
|---|---|
| A paid, B not | 60,000,000 held. Waits until the deadline. Then the usual [choices](#amount-differs-or-rates-stop): wait, new terms for what arrived, refund |
| A has too little | A stays open with the rest |
| A has 61,000,000 | 60,000,000 for A. The other 1,000,000 is not allocated. With the customer's consent it is allocated to B, where 56,000,000 remain to be paid. Or it goes to the wallet, or back |
| Amount of B sent to account A, or to another of our accounts | [Counted where it arrived](#money-on-an-old-or-another-account), allocated to B by staff. No second credit |
| One of them late | The **last** transfer that completes the amount decides. [Late payment](#late-payment) for the whole request |
| One taken back by the bank before settlement | That instruction is open again. If it was replaced, staff send a new one for the missing part. Nothing was credited |
| One taken back after settlement | [Partial recall](LEDGER.md#f-partial-recall-10000-of-43770-try) with its amount |
| Refund | Each transfer goes back to the account it came from, as its own refund |

#### What an instruction counts

Four numbers that are never mixed:

| Number | Meaning | Changes |
|---|---|---|
| **Original amount** | What the customer was told to pay | Never |
| **Allocated** | Real money allocated to it. Never above the original amount | With each allocation |
| **Still open** | Original − allocated, while it is active. **Zero** once it is withdrawn or replaced | With allocation, withdrawal, replacement |
| **Reserved on the account** | What may still arrive there. [Own rules](#room-on-a-receiving-account) | Independent of "still open" |

**For the request: allocated (all instructions, old ones too) + still open (active ones) + not yet instructed = total.** "Not yet instructed" is normally zero. It is above zero only between withdrawing and sending new details, and staff see it as work to do. Original amounts are **never** added up for this check.

Example, total 117,000,000, in millions. B (57) is already paid. The customer had opened A and A2. A is on account 1, A2 on account 2, A3 on account 3.

| Step | Allocated | Still open | Sum | Reserved on accounts 1, 2, 3 |
|---|---|---|---|---|
| A (60) sent, B paid | B 57 | A 60 | 117 | 60, 0, 0 |
| A replaced by A2 (60) | B 57 | A2 60 | 117 | 60, 60, 0 |
| 40 arrive on A. A2 replaced by A3 (20) | B 57, A 40 | A3 20 | 117 | 20, 60, 20 |
| 20 arrive on A3. Settled, one credit | B 57, A 40, A3 20 | 0 | 117 | 20, 60, 0 |
| *Then* 60 arrive late on A2 | Unchanged. The 60 stay unallocated: wallet with consent, or refund | 0 | 117 | 20, 0, 0 |
| Transit over, bank checked | Unchanged | 0 | 117 | 0, 0, 0 |

Adding A's original 60 to A3 would give 80 for a debt of 60. Only its 40 count. No row of A, A2 or A3 was edited: each keeps its original amount, and only state and allocations are new.

#### Room on a receiving account

**Room = limit − really received − reserved.** It is checked for the day and for the month.

| Event | Reserved | Really received |
|---|---|---|
| Instruction sent | + its amount. Refused if there is no room | |
| Money recorded **on the account of this instruction** | − what arrived for it, allocated or not, never below zero | + **everything that arrived**, on the account and the day where the bank booked it |
| Money for this instruction recorded **on another account** | **Stays, as "may still arrive"**, if the customer opened the details. [Why](#money-on-an-old-or-another-account) | + on that other account |
| Part of it arrives | The rest stays reserved | + the part |
| Withdrawn or replaced, or request cancelled or rejected, customer **never opened** the details | Released at once | |
| The same, but the customer **opened** the details | **Stays, as "may still arrive"** | |
| Deadline passed | Stays | |
| Transit period over **and** a person checked the bank up to that day | Released | |
| Refund later | | Unchanged. The account did receive it |

- **Opening the details is recorded.** They are shown only on the site, never by email. Opening and withdrawing lock the same row, so one of them is first.
- "May still arrive" ends like an unpaid request: [transit period](#six-different-times) from the payment deadline, then the bank check. Staff cannot end it earlier.
- A reservation counts against **every** day until it ends, because we do not know on which day the money comes.
- **Two instructions at the same moment:** the account rows are locked in fixed order, then checked, then raised. The last room goes to one of them. A request with several instructions gets all its reservations or none.
- **Real money is always recorded, also above the limit.** Then the account has no room, and finance gets an alert.
- A replacement needs its own room while the old one may still arrive. If there is none, staff choose another account.
- An account that is paused or gets a lower limit keeps its reservations. It gets no new ones.

Example, account 1 with 150,000,000 a day, 65,000,000 already received:

| Step | Reserved | Received | Room |
|---|---|---|---|
| Before | 0 | 65,000,000 | 85,000,000 |
| A sent, 60,000,000 | 60,000,000 | 65,000,000 | 25,000,000 |
| A replaced by A2 on account 2. The customer had opened A | 60,000,000 | 65,000,000 | 25,000,000 |
| *Either:* the money still arrives on account 1 | 0 | 125,000,000 | 25,000,000 |
| *Or:* transit over, bank checked, nothing came | 0 | 65,000,000 | 85,000,000 |

#### Money on an old or another account

| Case | What happens |
|---|---|
| Full amount on old instruction A, A2 still open | In one transaction the money is allocated to A, which stays "replaced", and A2 is withdrawn. The customer is told at once not to pay A2. The reservation of A2 follows the table above |
| Part of it on A, for example 40,000,000 | 40,000,000 are allocated to A. A2 is replaced by A3 over 20,000,000. [Example](#what-an-instruction-counts) |
| Customer paid A **and** A2 | The first completes the amount. The second is not allocated: wallet with consent, or refund |
| On one of our accounts that was never named | Received counts there. Staff allocate it to B with a reason. **The reservation on the account of B stays** |
| On an account that is not authorised to receive | Recorded, **held, not allocated.** Alert to owners and compliance |
| After the request was cancelled | The request stays closed. The money is unmatched: refund, or a new request |
| After it was completed | Unmatched. No second credit, no second commission |

**Why the reservation stays:** money on another account does not prove that nothing is on its way to the first one. The customer may have sent a second transfer. The reservation ends only after the transit period and the bank check, also when the request is already completed. If a second transfer does arrive, it is recorded, not allocated, and returned or put in the wallet with consent. The room then changes from reserved to received.

**Request and customer limits are raised once, at acceptance, with the total of the request.** Sending, replacing or withdrawing an instruction never changes them. One settlement row per request makes one credit and one commission certain.

**Every day the system compares:** received on each account = its recorded bank transactions. Reserved = its open and "may still arrive" instructions. Allocated + still open + not yet instructed of a request = its total. Customer and exposure counters = open requests. A difference opens a case and blocks new instructions on that account.

**Limits look at the whole.** Customer limits, staff limits, exposure limits, monitoring and reporting thresholds always use the total of the request, and open requests of one customer together. **Splitting is for our own logistics,** for example because we need money in two banks. It must never serve to stay below a limit of a bank, a law or our own rules. Staff choose a reason from a list. If each part is below a reporting threshold and the total is above it, the request goes to compliance before any details are sent.

**Only accounts that may receive this money:** in the company's name, or with a written agreement that counsel has approved (D-29), confirmed by an owner with evidence.

## 3. Price validity

Decision **D-21, approved**: how long a price holds is set by administrators, never in code. **Every duration below is an example**, stored as an ordinary setting.

### Two separate times

| | Quote validity | Payment deadline |
|---|---|---|
| Question | How long may the customer think? | How long may the customer take to pay? |
| Runs | From the quote until "Accept" | From "Accept" until the transfer is sent |
| When it ends | The quote is gone. Nothing happened | The request becomes overdue. See [six different times](#six-different-times) |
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

### Six different times

| Time | Set by | Decides |
|---|---|---|
| Quote expiry | Rule, when the quote is made | Whether the customer can still accept |
| Payment deadline | Rule, at acceptance. Can only move later | **The price**, together with the next two |
| Sent | The bank: statement or the customer's bank confirmation. The basis is saved. A receipt picture alone is not enough | In time or late |
| Booked on our account | Our bank statement | Whether it arrived within the transit period |
| Checked by staff | The platform | **Nothing about the price** |
| End of the transit period | Deadline plus a number of working days from the validity rule (example 3), fixed at acceptance and shown to the customer | How long we wait for money that was sent in time |

| Sent | Booked | Checked | Result |
|---|---|---|---|
| By the deadline | Within the transit period | **Any time, also weeks later** | Agreed price |
| After the deadline | Any time | Any time | [Late payment](#late-payment) |
| By the deadline | After the transit period | Any time | Late payment. Staff see that it was sent in time, so keeping the old price is one choice with a reason |
| Unknown | By the deadline | Any time | Agreed price. It must have been sent before |
| Unknown | After the deadline | | Investigation. Staff ask for a bank confirmation. Without one by a set date: late payment |

- A date without a time counts as in time if it is an earlier day than the deadline. On the same day, a confirmation with the time is needed.
- Exactly at the deadline is in time. For several transfers, the **last** one that completes the amount counts.
- **Proof that arrives late.** If the proof shows that the first line of the table was true all along, the agreed price is given, even after "closed unpaid". If the customer already accepted new terms or received a refund, that result stays. An owner may decide on compensation.
- "Closed unpaid" needs a person to confirm that the bank was checked up to the end of the transit period.
- **Cancelled** requests have no price left. The customer cannot cancel after stating "I have paid" or uploading a receipt.

### Late payment

The money is recorded but **not credited**. Staff choose one:

| Choice | Needs |
|---|---|
| Keep the old price | Permission and a reason |
| Offer a new price | **The customer accepts it.** The offer has its own quote validity and can be repeated |
| Return the money | Staff, or the customer's choice. It is a [refund](LEDGER.md#3-refunds) with its own steps |

No answer is never a yes. The request stays open with reminders until the customer or staff decide.

### Terms and proposals

| Version | When | What is saved |
|---|---|---|
| 1, original | At acceptance | Price, amounts, commission calculation, rule versions, deadline, limits |
| 2 and later, proposal | Late payment, or a different amount | The same, plus reason and who made it |

- A version is never edited. A proposal is open, accepted, declined or lapsed, and only one can be open.
- **Acceptance is saved with** time, account, session, language, the exact text shown and a fingerprint of the terms. Staff cannot accept for a customer.
- Each version has its own commission calculation. That is a calculation, not a charge.
- **Settlement names one accepted version as final.** The database allows one settlement for each request, and its journal holds the only commission charged.
- An accepted proposal passes the [exposure limits](#10-exposure-limits) like a new request.

### Amount differs, or rates stop

- **Too little:** wait for the rest until the deadline, or exchange what arrived if the customer [accepts new terms](#terms-and-proposals), or return it. [Entries](LEDGER.md#partial-payment)
- **Too much:** exchange the agreed amount. The rest is credited in the currency paid, or returned.
- **The rate source stops:** accepted deals stand. Automatic quotes pause. Customers can [ask for a manual price](OPERATIONS.md#2-when-prices-are-old).

**What this costs:** the company carries the price risk until the deadline plus the bank's time. Shorter times for volatile pairs, wider margins and [exposure limits](#10-exposure-limits) keep it small.

## 4. Payment problems

| Case | What happens |
|---|---|
| Payer is another person or account | Nothing credited. Goes to investigation, then compliance decides on a return |
| Same receipt twice | Warning to staff, the first request is shown |
| Same bank transaction twice | Refused by the database. [Banks that repeat references](LEDGER.md#2-bank-transactions-and-allocation) |
| Several transfers for one request | Each recorded and allocated on its own, to its [instruction](#payment-instructions). One settlement when the full amount is held |
| Paid before the deadline, seen later | The agreed price stands, however long the check takes |
| Paid after the deadline | [Late payment](#late-payment) |
| Money arrives after cancellation, or fits no request | Recorded and kept as ["received, not allocated"](LEDGER.md#other-cases). Staff link it to a new request or return it |
| Sent to a different company account than assigned | Both accounts are recorded, and staff confirm |
| Receipt but no money | Stays in "awaiting settlement". Reminder after a set time |
| Money without a receipt | Can be settled. The receipt only helps |
| Bank takes the money back later | Booked as customer debt, outgoing money stopped, alert. The wallet never goes below zero. [All seven cases](LEDGER.md#4-when-a-bank-takes-money-back) |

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
  sent --> uncertain: not on the statement in time
  sent --> completed: seen on the statement, wallet debited
  sent --> approved: partial or wrong transfer proven, rest still owed
  completed --> returned: bank sent it back, wallet credited by a new entry
```

- Only to a verified account in the customer's own name.
- Staff press "I am starting the transfer" **before** they open the bank. From then on nobody else can start it, and this claim never expires, because the money may have left.
- One person may approve and send (D-23).
- The reserved amount is **not** released while the result is unknown.
- The final debit and the "completed" state are written together.

### Payout attempts

Withdrawals, refunds and crypto deliveries share these rules. Entries for each case: [LEDGER.md](LEDGER.md#6-payouts-that-go-wrong).

| Point | Rule |
|---|---|
| Identifier | "I am starting the transfer" creates **attempt 1** with its own ID, for example `PX-2050-1`. Staff write it in the transfer note, so it can be found on the statement |
| Fresh sign-in | At the start of every attempt, and to resolve an uncertain one |
| One at a time | The database allows one open attempt for each payout |
| **Proof of not sent** | The bank statement **and** its list of pending and scheduled payments, from the start of the attempt until after the bank's own cut-off, without this attempt. For crypto: the wallet's history and the address on a public explorer, with nothing pending. File, reason and fresh sign-in are saved |
| Uncertain | No new attempt, no release, no time limit that decides by itself. Reminders continue |
| Retry | Only after proof of not sent, or for the rest of a partial transfer. Without an owner: sent − come back + new attempt never above the payout (a bank cost we carry counts as come back). The second attempt alerts the owners. Beyond a set number, an owner must allow it |
| After a wrong transfer | [Replacement](#replacement-after-a-wrong-transfer), only by an owner |
| Partial or wrong transfer | What really left is recorded. The [entry](LEDGER.md#6-payouts-that-go-wrong) follows the bank, not the plan |
| Returned after completion | New incoming bank transaction. **The kind of payout decides where it goes:** withdrawal to the wallet, refund back to "refund payable", wrong transfer to the payout error. [The one table](LEDGER.md#what-a-returned-payment-does) |
| Daily limits | Per payout, per person and per day for the company, set by an owner. They count **everything that is sent**, also wrong transfers and replacements. Money that comes back does not lower the day's use. Above the limit an owner must act, and all owners are alerted |
| Daily comparison | Every outgoing line in bank and wallet needs [one explanation](TREASURY-AND-PNL.md#every-outgoing-line-has-one-explanation). Withdrawals, refunds and crypto need an attempt. A line without an explanation is a critical alert. If the comparison is older than a set time, new attempts are refused |

#### Replacement after a wrong transfer

Five amounts are kept apart:

| Amount | Example | Rule |
|---|---|---|
| Owed to the customer | 1,000 | Fixed |
| Delivered to the verified account | 0, then 1,000 | **Never above what is owed** |
| Still owed | 1,000, then 0 | Owed − delivered. A returned refund raises it again, a returned withdrawal does not |
| Left our bank | 1,000, then 2,000 | Every transfer, always recorded. Can be above what is owed |
| Payout error | 1,000 | Until it comes back or an owner writes it off |

1. The wrong transfer is proven by the statement, booked as payout error, and has an incident. Nothing of this payout is open or uncertain.
2. **An owner** approves a replacement: for this payout, this wrong attempt and this incident, with evidence, reason and fresh sign-in. At most what is still owed. All owners are alerted.
3. The approval allows **one** attempt with its own new ID, for example `PX-2050-2`, to the customer's verified account. It lapses if the amount still owed, the destination or the incident changes first.
4. Personal, payout and company limits count it in full.
5. Recovery of the wrong transfer goes on separately. It never pays the customer.

There is no general "send again" right. One owner is enough, unless the [approval rule](#8-who-may-do-what) asks for two.

| Case | Result |
|---|---|
| Two owners, or two devices, at the same moment | One open replacement per payout. The second is refused |
| 600 right, then 400 to a wrong account | Delivered 600, still owed 400. Replacement of at most 400. Left the bank: 1,400 |
| The wrong transfer comes back **before** the replacement starts | The approval lapses. An ordinary new attempt is possible |
| It comes back **after** | Closes the payout error. No credit to the customer |
| The replacement also goes wrong | Second payout error, new incident, new approval |
| An attempt is uncertain | Refused until it is resolved |
| Refund, or crypto | The same rules. For crypto we plan with no return |

**What software cannot do.** It allows one attempt inside the platform. It cannot stop someone from opening the bank or wallet and sending twice, or sending without an attempt. That is found by the daily comparison, and limited only by the limits in the bank and in the wallet themselves.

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

**What software cannot do** is [the same here](#payout-attempts), and a crypto transfer cannot be called back. The wallet needs its own limits, allowed addresses and a daily check. The company's own coins need a written safekeeping rule before real money.

There are no customer crypto balances, deposit addresses or keys in the platform.

## 8. Who may do what

**One authorised person can finish an ordinary request.** "Fresh sign-in" means the second factor is asked for again, unless it was given in the last few minutes.

| Action | Needs |
|---|---|
| Review, send payment details, settle a payment, approve a conversion | 1 person with the permission, within the [personal limit](PERMISSIONS.md#4-limits) |
| Manual quote, request for a customer, waiving a commission | 1 person with that permission and limit, reason. The customer accepts |
| Helping a customer register without email | 1 person with that permission, evidence, fresh sign-in. Owners are alerted. [It does not verify the mailbox](NOTIFICATIONS.md#5-when-the-email-does-not-arrive) |
| Purchase from a supplier, own transfer, cost | 1 person with that permission and limit, evidence. Fresh sign-in |
| Withdrawal, crypto delivery, uncertain payout | 1 person, fresh sign-in, claim before sending |
| Prices, commissions, sources, other business settings | 1 person, preview. Fresh sign-in to publish |
| Company bank account | 1 person, fresh sign-in, reason. All owners are alerted at once |
| Ledger correction | 1 person with the finance permission, fresh sign-in, reason and evidence. All owners are alerted |
| Recall, recovery, write-off | [Who and what](LEDGER.md#5-restriction-recovery-and-write-off). Write-off only by an owner |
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

A claim is a courtesy that prevents double work. **The database is what prevents double money:** one active payout per request, one ledger journal for each business step, and a state that changes only once.

## 9. Website and Telegram at the same moment

Today Telegram only alerts. The design already covers later approval from both places:

1. Both send the same command to the same service, with the staff member's own identity.
2. The service locks the request and checks its state and the person's permission.
3. If a colleague holds the request, the answer is "being handled by …". Otherwise the first one wins, and the second gets "already completed by …". Nothing changes.
4. The database allows one settlement per request, so a second credit is impossible even if the check above had a fault.

The test for this starts with PR 7, long before Telegram approval exists.

## 10. Exposure limits

An accepted price is a promise that costs us money if the market moves. Without limits, someone could accept many prices and pay only the good ones. **All values are settings. None is in the code.**

| Limit | Counted in |
|---|---|
| Open unpaid requests per customer | Number |
| Locked amount per customer | Reporting currency |
| Locked amount per currency and per pair | The currency we promised |
| Locked amount per service, and per price level | Reporting currency |
| Total for the company | Reporting currency |
| Requests a customer accepted and never paid, within a chosen period | Number |
| What we can deliver | The currency we promised, see [below](#what-we-can-deliver) |

- **Every limit is checked, not just one.** Within one limit, the most specific value applies: customer, then level, then everyone.
- Amounts are turned into the reporting currency with the price at acceptance. The same figure is released later, so counters always return to zero.
- **A bank-paid service cannot be switched on** until the limits for open requests per customer and for the company total have values.

### What we can deliver

The **free stock** of a currency. Every other page uses these words in this meaning.

| | Line | Contains | Not in this line |
|---|---|---|---|
| | Stock | Our bank accounts in this currency, or coin stock, as in the ledger | Cashbox. Money on its way between our accounts. What suppliers or customers owe us. Payout errors. Agreed purchases not yet delivered |
| − | Wallets | Available **and** reserved | |
| − | Held for requests | Allocated to a request, not settled | Becomes ours only at settlement |
| − | Not allocated | Arrived, not linked | |
| − | Refunds payable | Decided, not yet sent | No longer in "held" or "not allocated" |
| − | Other dues | What we owe suppliers and others in this currency | |
| − | Promised | What accepted, unfinished requests will deliver in **this** currency | The money the customer pays with. That is in "held" or "reserved", in its own currency |
| − | Safety reserve | Setting | |
| **=** | **Free stock** | | |

Each amount is in exactly one line. Every ledger step moves it from one line to another in one transaction, so nothing is missed and nothing is subtracted twice.

| TRY, sample | Stock | Wallets | Held | Not allocated | Refunds | Promised | **Free** |
|---|---|---|---|---|---|---|---|
| Start | 100,000 | 30,000 | 50,000 | 0 | 0 | 0 | **20,000** |
| 10,000 arrive | 110,000 | 30,000 | 50,000 | 10,000 | 0 | 0 | 20,000 |
| Allocated, not settled | 110,000 | 30,000 | 60,000 | 0 | 0 | 0 | 20,000 |
| Refund of it approved | 110,000 | 30,000 | 50,000 | 0 | 10,000 | 0 | 20,000 |
| Refund sent | 100,000 | 30,000 | 50,000 | 0 | 0 | 0 | 20,000 |
| The 50,000 are settled into USD | 100,000 | 30,000 | 0 | 0 | 0 | 0 | **70,000** |
| Another customer is promised 15,000 TRY | 100,000 | 30,000 | 0 | 0 | 0 | 15,000 | 55,000 |
| Settled into the wallet | 100,000 | 45,000 | 0 | 0 | 0 | 0 | 55,000 |

Forgetting the held money at the start would show 70,000, which is wrong.

- Coin stock also needs a figure staff enter, with a maximum age. The lower of ledger and figure counts. If it is missing or too old, it counts as zero.
- The administrator chooses for each currency what happens when it is not enough: refuse, or accept and alert. Ready value: refuse.
- It is read in one statement while the counter of this currency is locked. Treasury commands that take money out lock the same counter first.

### At acceptance

In **one database transaction**: lock the customer and the counters in the [fixed order](LEDGER.md#8-database-transactions-and-locks), check every limit, raise the counters, save the request. If one limit is reached, nothing is saved and the customer reads "not available for this amount right now". Two customers who want the last room: one gets it. The same command twice counts once.

### When it is released

| Event | Effect |
|---|---|
| Quote not accepted | It was never counted |
| Cancelled before payment, or rejected | Released |
| **Deadline passed** | **Not released.** Money may be on its way. It counts fully for the customer. For the other limits it counts with a share set by administrators, until the transit period ends |
| Closed unpaid | Released, and counted as "accepted and never paid" |
| Settled | Released in the settlement transaction. It is now a real balance |
| Late payment waiting | Released. A new price must pass the limits again |
| Found later although sent and booked in time | We keep our promise even above a limit. Counted, with an alert |
| **Paid from the wallet** | The money is reserved, so there is no risk of non-payment. It does not count as unpaid. It counts for currency, pair, company and deliverable amounts until completed |
| A limit is lowered | Accepted requests stay. New ones wait until there is room |

A daily job adds up all open requests and compares the result with the counters. A difference raises a critical alert and stops new quotes for that currency.

## 11. When something changes while a request is open

**An approval names exactly what was approved:** terms version, destination, amount and the version of the approval rule. Before every step that moves money, the system checks again, after taking the locks: the person's permission, the customer's restrictions, the accounts and the current rule.

| Change | Effect on an open request |
|---|---|
| Approval rule becomes stricter | The stricter rule applies to everything not yet carried out. An existing approval counts as the first one |
| Approval rule becomes looser | The request keeps the rule it started with |
| Terms change through an accepted proposal | Earlier approvals no longer count |
| Staff member loses the permission or is blocked | Refused at the next click. Work claims end. A started transfer stays open, marked uncertain, for another authorised person or an owner |
| Customer is restricted, or KYC is withdrawn | Nothing goes out. Incoming money is recorded. For a compliance reason it is held until compliance decides. For a debt it may be credited, but cannot leave |
| Customer's bank account loses approval | A payout that has not started stops. The customer cancels and chooses another account |
| Company account closed or changed | Payment details already sent stay valid, and money arriving there is recorded. If the account is suspected of fraud, open requests are paused and the customers are told |
| Price, commission or validity rule | None |
| Source fails or staff switch to a manual rate | None |
| Service paused | No new quotes or attempts. Incoming payments can be settled |

**A transfer that was started is always recorded as it happened,** whatever changed meanwhile. The money has already moved.
