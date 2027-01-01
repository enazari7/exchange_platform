# Daily operation

**The principle, confirmed by the owner:** *PhoenixExchange is a human-operated online exchange office supported by configurable automation. Non-technical authorized staff must be able to manage normal business operations, settings, and recoverable operational failures without relying on a developer.*

What follows from it:

- **If automation stops, the office stays open.** Every automatic step has a way for a person to do it.
- **Staff use buttons and forms.** Never files, SQL, server settings or a new release.
- **A person can replace automation, not a protection.** Ledger, permissions, reconciliation, sanctions, privacy and settlement rules cannot be skipped.
- **Uncertain money needs evidence, not another try.**

## 1. Enquiries: one door for manual prices and staff-created requests

An **enquiry** is a question: "what would this cost?" It is not an order, promises no price and reserves nothing. Two things start one:

| Started by | When |
|---|---|
| **Customer** | No automatic price is available, the amount is above the automatic range, or the pair is set to manual quotes |
| **Staff, for a customer** | The customer called, wrote or came in |

Both go into the same queue and become a normal request in the same way.

```mermaid
stateDiagram-v2
  [*] --> draft: staff start it for a customer
  draft --> open
  [*] --> open: customer asks on the site
  open --> claimed: an employee takes it
  claimed --> open: released
  claimed --> offered: quote sent, with an end time
  offered --> accepted: customer accepts in the own panel
  offered --> claimed: quote expired or customer asks again
  offered --> declined: by the customer
  open --> withdrawn: by the customer
  claimed --> refused: with a reason
  accepted --> [*]: a normal request, same rules as all others
```

### Manual quote

1. An authorised employee takes the enquiry. The screen shows the last valid reference price and its age, the price the customer's level would give, commission, and the limits.
2. The employee enters a price or a margin, and the end time. Reason and source of the price are saved.
3. **Checks before sending:** permission and [personal limit](PERMISSIONS.md#4-limits), buy below sell, distance from the last reference within a set limit, commission by the normal [rules](COMMISSIONS.md). Too far away: an owner must send it. With no reference at all, the employee confirms the source in words.
4. The customer sees rate, commission, total and countdown, marked "offer made by our staff".
5. **Nothing is binding until the customer accepts.** Then the [same acceptance](WORKFLOWS.md#at-acceptance) runs as for an automatic price: eligibility, verification, restrictions, exposure limits. The price is locked as usual.

How long a manual quote holds is its own [validity rule](WORKFLOWS.md#3-price-validity), for example 10 minutes. The price is for this customer and enquiry only. It never appears on the site or in a channel, and it does not become a reference price.

### Staff-created request

| Step | Rule |
|---|---|
| Choose the customer | Search by name, email or customer number. Results show only what is needed to be sure. Each search is recorded |
| No account yet | Send an invitation. The customer registers and is verified as usual. The draft can wait |
| Fill in | Service, currencies, amount, automatic or manual quote, **origin**: Telegram, WhatsApp, phone, in person, other |
| Send | The offer appears in the customer's **own** panel, with a notice by the channels that are switched on |
| **Acceptance** | **Only by the customer, signed in.** Saved with the same [evidence](WORKFLOWS.md#terms-and-proposals) as any other. In the office the customer does this on their own phone |
| Afterwards | Same queue, payment, settlement and ledger. The request shows "created by staff", who, when and from where |

- There is no "sign in as this customer" and no "accept for the customer".
- Eligibility, verification, bank account checks and limits are the same as for everyone. An unverified or restricted customer can get a draft, not an offer.
- The employee who created a request may also settle it (D-23). Reports show when one person did both.

### No duplicates

| Situation | Result |
|---|---|
| Same origin and same conversation reference again | Refused, the first enquiry is shown |
| Same customer, service, currencies and similar amount within a set time (example 24 hours) | Warning with a link. Staff confirm that it is a second one |
| Customer also asks on the site | Both are shown side by side. Staff close one as "same as" |
| Accepted twice, two tabs, two clicks | One request. The database allows one per quote |

**Conversation reference:** optional, up to 64 characters, for example a ticket number or "TG 31 Dec, 14:05". **Not** phone numbers, user names, chat text or screenshots. The form refuses what looks like a phone number, and says why.

## 2. When prices are old

| Part | Behaviour |
|---|---|
| Automatic quotes | **None on an expired price.** Never |
| Website | Stays up. Shows "prices are being updated" and the last update. Offers **"Ask for a price"** |
| Accepted requests, payments, settlement, withdrawals, KYC, support | Continue |
| Channel | Skips the post |
| Staff | Alert, and a task: switch source, enter a manual rate, or answer enquiries one by one |

A **manual rate** is for everyone, published with an end time. A **manual quote** is for one customer. Both work without any source.

## 3. Automation Center

One page shows everything that runs by itself. It is for administrators, not for developers.

| Area | Shows |
|---|---|
| Rate sources | Each source and pair: working, late, refused, format changed |
| Email | Accepted, refused, waiting. Use of today's allowance |
| Telegram | Alerts and channel posts |
| Scheduled jobs | Reminders, daily checks, reports, cleaning up |
| Reports | Last closing, last export, differences |
| Backup | Last backup, last restore test, free space |

Each line has: a status in words, last success, next run, reason of the last failure, and **what you can do**.

| Button | Allowed when | Effect |
|---|---|---|
| Run now | The job is safe to repeat. Not more often than its own limit | Starts one run. A run already under way is shown instead |
| Pause, resume | Always for non-critical jobs. Critical ones need a reason and an end time | Alert to owners. A paused job resumes by itself at the end time |
| Try again | Only items marked "can be repeated" | New attempt, counted |
| **Message uncertain** | Telegram or email gave no clear answer | "It arrived" or "it did not, send again", after looking. [Rules](RATES-AND-TELEGRAM.md#9-delivery-and-uncertain-results) |
| Do it by hand | A manual way exists | Opens it: enter rate, switch source, publish now, copy the text |

**What the page refuses:** repeating a settlement, payout, refund or ledger entry. These show "needs a check" and lead to the request, where the [rules for uncertain money](WORKFLOWS.md#payout-attempts) apply.

**Jobs that cannot be paused:** ledger checks, exposure comparison, audit copy, deletion of expired documents. Pausing them would hide a problem.

### Common failures, without a developer

| What happened | The page says | The administrator does |
|---|---|---|
| Source does not answer | "No answer since 10:15. Fallback in use" | Nothing, or chooses another source |
| Source changed its format | "We no longer understand this source" | Switches to a fallback or manual rate. A developer repairs the adapter later |
| Price jumped | "Change of 6%. Held back" | Confirms, or enters a rate |
| Email allowance nearly used | "82 of 100 today. Notices wait" | Pauses less important notices, or decides on the paid plan |
| Email refused | "Address does not exist" | Asks the customer, corrects the address |
| Bot removed from a channel | "No right to post" | Adds the bot again, presses test |
| Channel post uncertain | "Look in the channel" | Confirms |
| Backup missing | "Last backup 2 days old" | Follows the guide, calls the person for the server |
| Database or server down | The page itself is down. The outside monitor sends an alert | **Needs the technical person** |

## 4. Where staff end and a developer begins

| Staff can, without code | Needs a developer |
|---|---|
| Choose, order, pause and test sources that have an adapter | A new website or API, or repair after a changed format |
| Map symbols, markets and units, set adjustments | A new calculation method |
| Everything about levels, commission, validity, limits, schedules | A new service or a new step in a workflow |
| Roles, permissions, limits | A new permission |
| Events, channels, texts, languages of notices | A new event or a new channel type |
| Templates with the given fields | A new field |
| KYC rules per country, challenge texts | A new kind of document check |
| Payment account fields from the list, per country | A new kind of account field with its own check digits |
| Confirm, retry, switch to manual | Server, database, updates, restore |

## 5. Working together

| Function | Detail |
|---|---|
| Shared queue | All enquiries, requests, cases and differences in one list. Filters, age, next step |
| Assignment | Take, hand over, release. [Claims](WORKFLOWS.md#claiming-a-request) |
| Internal notes | On customers, requests, accounts and cases. Never visible to the customer. Not editable after saving, a correction is a new note. Help text: no card numbers or passwords |
| Reminders | Times per step are settings. First the person, then the group, then the owner |
| Customer page | Verification, accounts, wallets, requests, notices, restrictions, notes, history, each by permission |
| Audit | Search by person, customer, request, setting, time. Read only |
| Exports | Two permissions, with and without customer data. Recorded with the filter used |

## 6. Backup and recovery

The page shows age, size and result of the last backup and the last restore test, with a guide in plain words: who to call, what to tell customers, how to note requests on paper meanwhile, what to check after coming back.

**There is no restore button.** Restoring replaces the books. It is done by the technical person with an owner present, followed by a comparison with the bank statements from the time of the backup onwards.

Administrators never get direct access to the database, a field that sets a balance, or a switch that skips a check.

## 7. When it is built

| PR | Part |
|---|---|
| 5 | Source settings, fallback, manual rate |
| 7b | Enquiries, manual quotes, staff-created requests, duplicates |
| 7 | Queue, notes, assignment, reminders |
| 9 | Automation Center: sources, email, Telegram, jobs, backup status |
| 10b, 13 | Treasury and report lines in the same page |
