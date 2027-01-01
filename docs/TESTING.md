# Testing

A test that was not run is reported as not run. Tests are never disabled to pass.

## 1. Every pull request

Format, lint, types, unit and integration tests against real PostgreSQL, build, migrations from empty, dependency and secret scan. Three languages, both themes. No outside service is called in CI.

## 2. What must be proven, by pull request

| PR | Must be proven |
|---|---|
| 2 Email | [Section 5](#5-email-and-sessions). An unverified account can do nothing, also through the API. Links work once, expire, and fail for another account. Known and unknown addresses get the same answer in the same time. Limits hold. Email change needs the new address. Mail server down or limit reached. Three languages. Nothing is sent outside in CI |
| 2 Sign-in | Every role is denied what it should not do. Every route and command without a declared permission is closed, checked by a list of all routes. Another customer's data returns "not found". Staff and customer sessions do not cross. Forged requests fail |
| 3 Settings | Sensitive settings refuse without a fresh sign-in. With second approval on, the same person is refused. A published version cannot change. Restore creates a draft. **Personal limits:** no record means zero, for owners too. Nobody sets their own. Setting needs an owner, fresh sign-in and reason. Two editors do not overwrite each other. Two publications at once: one waits, checks again, and is refused if its preview is out of date. A quote during publishing uses one publication number only. Unsafe values are refused in the form, the API and import. Account limits are respected |
| 3b Roles | [Section 5a](#5a-roles-and-assisted-registration) |
| 4 Ledger | Section 3 |
| 5 Prices | The worked example matches exactly. Thousands of random rules: buy below sell in each level, lowest sell above highest buy, no gain by going round currencies even with zero commission, rounding never against us. Rule order. Preview equals result. A customer price never appears in a public or cached answer. Stale, failed, conflicting, jumping and malformed sources. No automatic move to another market. **Changed page or API format, swapped buy and sell, toman instead of rial: refused, never published.** Switch to fallback and manual rate without a release. A source without permission record cannot be switched on. Publishing after confirmation only. The page reader stops at a refusal, login or captcha |
| 5 Commission | Both sides have a rule: only the measured side counts, in every cell. A pair rule measures its own side. An any-currency rule with a threshold is refused. 999.99, 1,000.00 and 1,000.01, and the same for TRY, EUR and a currency without decimals. All nine places in the order. Overlapping rules refused. No rule means zero. Minimum, maximum, rounding. Preview equals result. A later rule change leaves old requests alone |
| 5 Schedule | Open, closed, holiday, both clock changes, opening moment. Overrides. Suspended price still ages. A refresh never changes a promised price. Call limit of the source respected |
| 5 Validity | Every place in the rule order. Range edges and overlaps. Each market condition, and changes exactly at a border. Volatile on and off. No default: quotes refused. No duration exists in the code. Preview equals result |
| 6 KYC and accounts | Wrong file type with a safe name, huge image, damaged file, metadata removed, no access without the open case, every view recorded, missing screening blocks approval. Name difference blocks an account |
| 6b Video | Challenge: used twice, expired, of another customer, changed in the browser: refused. Too long, too large, wrong type, damaged and hostile files. Conversion stops at its limits and has no network. Camera refused, no recorder, opened inside another app. Connection lost during upload. Playback only with the open case, each view recorded. Raw file gone after 24 hours, video gone after its period. **By hand on a real iPhone (Safari) and Android phone (Chrome), in three languages** |
| 7 Purchase | Section 4 |
| 7b Enquiries | [Section 4d](#4d-enquiries-and-staff-created-requests-pr-7b) |
| 8 Notifications | Security events cannot be switched off, also through the API or import. Missing language. Missing required field. Refused, limit reached, uncertain, came back. A security link is never sent twice. History never says "delivered" without a report. No private data in any text |
| 8 Telegram | Fake server returns success, 429, refusal, 5xx, timeout before and after sending. Crash before and after each send, and two workers at once: an alert leaves at most twice. No sensitive data in any message. Support links refuse unsafe addresses such as `javascript:` |
| 9 Automation Center | Each failure in the [table](OPERATIONS.md#common-failures-without-a-developer) is caused on purpose and solved on the page, **by a non-technical person, without help**. "Run now" twice gives one run. Settlements and payouts cannot be repeated from here. Checks that protect money cannot be paused |
| 9 Operation | Fresh start from the guide. Restore from backup. Production refuses sandbox mode |
| 10 Conversion, withdrawal | Two requests for the same money: one wins. Both sides or nothing. Cancel at every step. Uncertain never releases money. [Sections 4b and 4c](#4b-payouts-and-refunds) |
| 10b Treasury | Opening balance twice: refused. Own transfer is never a trade. Opening balance makes no trade. Supplier deals in every [state](TREASURY-AND-PNL.md#supplier-deals): agreed, in parts, completed, cancelled, failed, each step twice and at the same moment. Inactive supplier or limit reached: refused. Every entry of [TREASURY-AND-PNL.md](TREASURY-AND-PNL.md#6-ledger-entries) |
| 11 Crypto | Two people claim at once. A sending claim never expires. Crash after claim. Same transaction twice. Changed address. Both ways to pay |
| 12 Channel | A timeout, crash or second worker never causes a second post. Both clock changes. A private level cannot reach a public channel without approval. **Repeating window:** 09:00 to 21:00 every 15 minutes gives exactly 49 slots, in summer and winter, and on both days of the clock change. Two schedules at one minute give one post. "Only when changed" after a confirmed, a skipped and an uncertain post. No valid price all day: one alert, no post |
| 13 Reports | Every total equals the ledger. Screen equals export. Day limits in the chosen time zone. Hidden formulas are made harmless. Planted differences are found |
| 13b Results | All [acceptance tests](TREASURY-AND-PNL.md#10-acceptance-tests), starting with 35,000,000, 42,500,000 and 27,500,000. Legs, equivalents, missing rates |

## 3. Ledger

Random sequences of operations must always keep these true: each journal sums to zero per currency, stored balances equal entries, no customer balance below zero, no customer debt below zero, a repeated command changes nothing, a reversal restores the balance, a second reversal is refused, reserved equals used plus released, allocations never exceed their bank transaction. **Every example in [LEDGER.md](LEDGER.md) is a test with exactly these numbers.** Then the same in parallel, with amounts above 64 bits, with toman and rial input, and with an application role that tries to write directly. Commands in opposite order on the same accounts, requests and customers finish without a lasting deadlock. Retries stop at the limit and leave nothing behind.

These tests are the condition for keeping our own ledger.

## 4. Settlement

| Case | Expected |
|---|---|
| Same request approved from the website and a simulated Telegram channel at the same moment | One credit. The second is told who completed it |
| The same button pressed twice, or a retry after a lost answer | One credit, same answer |
| Server stops between any two steps | Everything or nothing |
| Settle after **quote expiry** without acceptance | There is no request. Money is unmatched |
| Settle after the **payment deadline** | Allowed. Every row of the [table of times](WORKFLOWS.md#six-different-times) is one test, with days and with "closed unpaid" in between |
| Proof arrives after the transit period | Sent and booked in time: agreed price. Booked too late: late payment. New terms or refund already done: unchanged |
| Settle after **cancel** | Refused. Money is unmatched |
| Same bank transaction on two requests, also at the same moment | Second refused |
| Two real transfers with the same bank reference | Refused until confirmed with statement line, reason and fresh sign-in |
| Two transfers, one before and one after the deadline | Late payment |
| **Two payment instructions, 60,000,000 and 57,000,000 toman** | One credit of 20,800 TRY, one commission calculation, when both are held. Exact [entries](LEDGER.md#one-request-two-company-accounts) |
| Instructions that add up to more or less than the total, one rial too much | Refused |
| **The [example with A, A2 and A3](WORKFLOWS.md#what-an-instruction-counts)**, step by step | Exactly these numbers. Sum always 117,000,000. Original amounts unchanged. The late 60,000,000 stay unallocated |
| Partial payment on two old instructions, in both orders, and at the same moment as a replacement | One sum, one settlement, no instruction above its original amount |
| Money allocated to a replaced instruction is recalled before settlement | "Not yet instructed" rises by it. Nothing credited |
| B paid to account A. A paid twice. Receipt of A used for B | Linked by staff. Second stays not allocated. B stays open |
| **Room on accounts:** the [example](WORKFLOWS.md#room-on-a-receiving-account) with 150,000,000 | Exactly these numbers after each step |
| Two requests want the last room at the same moment. One request with two instructions, room for only one | One gets it. None is sent |
| Replaced, withdrawn, cancelled: details never opened, opened, opened at the same moment | Released, kept, one clear order and no gap |
| Staff try to release a reservation before the transit period ends | Refused |
| Money on a replaced instruction: all, part, and on both | [Table](WORKFLOWS.md#money-on-an-old-or-another-account). One credit, one commission |
| Money on an account never named, on one not authorised, after cancel, after completion | Allocated by staff, held, unmatched, unmatched |
| **PR 7 acceptance, from the FIRST review:** B is paid in full on another account, the request completes, then a second transfer arrives on the account of B | The reservation of B stays until the transit period is over and the bank was checked. The second transfer uses it. One credit, one commission |
| The same without a second transfer | Released only after the bank check, once |
| Real money above the account limit, booked on another day than sent | Recorded, alert, counted on the booked day |
| Ten replacements of one instruction | Customer and exposure counters unchanged |
| Random order of send, open, replace, pay, cancel, settle | The daily comparison finds no difference |
| One instruction withdrawn while its money arrives, at the same moment | Recorded and allocated once. Customer was told |
| A in time, B late. A recalled before and after settlement | Late payment for all. Open again. Partial recall |
| Both transfers recorded by two people at the same moment | One settlement |
| **One employee settles for two customers at the same moment,** room in the daily limit for one | One passes, one refused. Counter = sum of actions. No deadlock in 1,000 runs, also with the customers in opposite order |
| PR 7 without a limit record for this person | Every money action refused |
| Parts below, total above: customer limit, personal limit, exposure limit, reporting threshold | Refused or sent to compliance, as for one payment |
| Too little, too much, other company account, other currency | Exact entries from [LEDGER.md](LEDGER.md#2-bank-transactions-and-allocation) |
| New terms: accept twice, accept after lapse, accept an older version, staff try to accept | One result, refused, refused, refused |
| Three versions of terms, then settlement | One commission charged. All versions and calculations still readable |
| Rate, price rule, commission rule or validity rule changed after acceptance | The accepted deal is unchanged |
| Paid one second before, at and after the deadline, checked days later | Before and at: agreed price. After: late payment |
| Late payment without an answer from the customer | Nothing credited |
| Payment details sent late | Minimum time given, never beyond the longest hold |
| Extension by two people, after the end, beyond the limit | One move, refused, refused |
| Two administrators approve at the same moment, one-person rule | One credit, one commission |
| Claim ends or is taken over while the first person presses approve | One result. The other is told |
| Second approval switched on | A second, different person is required |
| Permission removed, approval rule stricter, customer restricted, account closed: each between approval and execution | As in the [table of changes](WORKFLOWS.md#11-when-something-changes-while-a-request-is-open) |

The Telegram side is simulated from PR 7, so the rule is proven before real Telegram approval exists.

### 4a. Exposure limits, PR 7

| Case | Expected |
|---|---|
| 50 acceptances at once with room for 10 | Exactly 10. Counters equal the sum of open requests |
| Each limit alone at, below and above its value | Accepted, accepted, refused |
| Limits for the two required values are missing | Service cannot be switched on |
| Every row of the [release table](WORKFLOWS.md#when-it-is-released) | Counters return to zero |
| Limit lowered below current use | Open requests stay, new ones wait |
| Stock figure missing or too old | Counts as zero |
| **[Free stock](WORKFLOWS.md#what-we-can-deliver) example**, and each step alone: allocation, late payment, partial payment, refund approved, sent, settlement | Exactly these numbers. Start is 20,000, not 70,000 |
| Random steps | Free stock = own position − money others owe us or on its way − cashbox − promised − reserve. The liabilities report shows the same lines |
| Acceptance at the same moment as a settlement or a treasury payment in this currency | One after the other. Never promised twice |
| Counter changed on purpose | Daily check finds it and stops new quotes |

### 4b. Payouts and refunds

Refund records in PR 7. Sending in PR 10, crypto in PR 11.

| Case | Expected |
|---|---|
| Two people start the same payout | One attempt |
| New attempt while one is open or uncertain | Refused |
| "Not sent" without statement, pending list or fresh sign-in | Refused |
| Partial, too much, wrong account | Exact entries from [LEDGER.md](LEDGER.md#6-payouts-that-go-wrong) |
| **Return of each kind:** withdrawal, refund, wrong transfer, too much, crypto, supplier payment | Exactly the [table](LEDGER.md#what-a-returned-payment-does) |
| Returned refund: payer unknown, a third party, a customer with a wallet, a restricted customer | Always the same refund payable. No wallet changes |
| Returned withdrawal of a restricted customer | Credited, cannot leave |
| Return in two parts, same line twice, message before the money, above the attempt, before the debit is seen | Added up, once, no entry, surplus unallocated, waits |
| **Wrong account, then replacement** | Exactly the example: delivered 1,000, left the bank 2,000, error 1,000, then 950 back and 50 loss |
| Two owners approve, or two devices start, at the same moment. Approval used twice | One |
| Replacement by someone who is not an owner, without incident or evidence, above what is still owed, while an attempt is uncertain | Refused |
| 600 right, 400 wrong. Replacement goes wrong too | Still owed 400. New approval needed |
| Wrong transfer comes back before, and after the replacement | Approval lapses. Payout error closes, customer not credited |
| Replacement when personal or company day limit is used up | Refused. The wrong transfer counted too |
| Refund above what is left of the bank transaction, or two refunds at once | Refused |
| Daily limit reached, or comparison too old | Refused, owners alerted |
| Withdrawal or refund line without an attempt | Critical alert |
| Each [kind of outgoing line](TREASURY-AND-PNL.md#every-outgoing-line-has-one-explanation) with the right, a wrong and no evidence (PR 10, 10b, 13) | Explained, refused, critical |
| Supplier payment, own transfer, bank cost, owner capital (PR 10b) | Explained without an attempt, no false alarm |
| One explanation for two lines, parts that do not equal the line, "cost" without permission | Refused |

### 4c. Bank recall, PR 10

Cases A to G of [LEDGER.md](LEDGER.md#4-when-a-bank-takes-money-back) with exactly those entries. Also: recall at the same moment as a withdrawal starts (one waits, no wallet below zero), notice without debit (no entry), write-off by someone who is not an owner (refused), payment after write-off.

**[Several recalls](LEDGER.md#several-recalls-of-one-purchase).** Ledger part in PR 4, cases in PR 10, matching in 13b.

| Case | Expected |
|---|---|
| 10,000, then 33,770, with and without commission | Exactly the two tables. Same end as one full recall |
| Each row of the order of events | Exactly these numbers |
| Random debits, recoveries, payments and money given back, with any wallet balance | Nothing ever above the original. Debt formula holds. Rounding zero when all is undone. Commission back at most once |
| Two recoveries, or a recovery and a withdrawal, at the same moment | One after the other. No wallet below zero |
| Same debit or recovery twice. Debit above the ceiling | No entry. Surplus to payout error |
| Full reversal after a partial recovery. Partial recovery after a full reversal | Refused |
| Wrong recovery reversed, then entered correctly | Totals down, then right |
| Payment that went to a purchase, a wallet and a refund | Taken in the fixed order |
| Recall of money paid on two instructions | Each bank transaction has its own ceiling, the purchase a common one |

### 4d. Enquiries and staff-created requests, PR 7b

| Case | Expected |
|---|---|
| Price expired | No automatic quote, also through the API. Enquiry possible. Other pages work |
| Enquiry without answer | Nothing reserved, no limit used |
| Employee tries to accept for the customer, by screen, API, or a copied link | Refused |
| Customer not verified, restricted, country closed | Draft possible, offer refused |
| Quote too far from the reference, above the personal limit, or with an employee's own account | Refused, owner needed |
| Manual quote accepted after it expired, twice, or on two devices | Refused, one request, one request |
| Exposure limit reached between offer and acceptance | Refused, as for every quote |
| Same conversation reference twice, same amount within a day | Refused, warning |
| Phone number typed as conversation reference | Refused with a hint |
| Commission waived after acceptance | Refused |

## 5. Email and sessions

PR 2, with a local mail catcher and a fake SMTP server. Nothing is sent outside.

| Case | Expected |
|---|---|
| Verification and recovery link opened twice | Second time refused |
| Older link after a newer one was sent, and after it was used | Refused after use. If Keycloak still accepts an unused older one, it expires within its short life, and the result is written down |
| Known and unknown address at registration, resend and recovery | Same answer. Times compared over many tries: no difference that a visitor can measure |
| Many registrations or resends from one address, one network, many networks | Limits hold. A real user can still sign in |
| Provider refuses because the limit is reached | Alert. Notices wait, **recovery and verification use the reserved share** |
| Provider suspended: refused sign-in, refused sender, no connection | Alert outside email. Signed-in users keep working. The page says email is delayed |
| Provider replaced | Four values changed, no code. The same tests pass against a second fake server |
| Password reset, second factor changed | All other sessions end |
| Staff permission removed or person blocked | Refused at the next request, also with an open page |

### 5a. Roles and assisted registration

PR 3b. Each line is tried on the screen **and** directly through the API.

| Case | Expected |
|---|---|
| Change own role, own limit, or a role one holds | Refused |
| Give a permission or a limit one does not have | Refused |
| Two owners remove each other at the same moment | One succeeds. One owner is left |
| Remove, suspend or downgrade the last owner | Refused |
| Permission removed while the person works | Refused at the next click. Claims end |
| Suspended person with an open page and a valid cookie | Refused |
| Customer price level changed to Partner | No right changes |
| Full limit editor against the plain form of PR 3 | Same records, same rules |
| Assisted registration: no evidence, old code, code of another browser, code twice, own account | Refused |
| Identity document as proof of a mailbox | Account opens, mailbox stays unverified |
| Received message: sender check failed, wrong code, another address | Mailbox stays unverified |
| Recovery by email for an unverified mailbox, or switching off its second factor | Refused |
| Real owner registers with an address that an assisted account only noted | Works |
| After "verified by received message" | Recovery by email is off until a link we sent worked once |
| The five points of the [Keycloak proof](NOTIFICATIONS.md#first-a-proof-then-the-feature) | All pass, or the feature is not built |

## 6. Interface

- RTL and theme screenshots compared for each release. Persian and Latin digits accepted.
- WCAG 2.2 AA: contrast, keyboard, focus, screen reader on sign-up, purchase and approval. Widths 390, 834 and 1360 px. 200% zoom. Reduced motion.
- A non-technical person tries the admin. Where they stop is a defect.

## 7. Before real money

Load including the exposure counters, outside security test, a simulated month of bank movements, server loss, full timed restore, outside ledger review, and a rehearsal of an uncertain transfer.
