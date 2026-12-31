# Testing

A test that was not run is reported as not run. Tests are never disabled to pass.

## 1. Every pull request

Format, lint, types, unit and integration tests against real PostgreSQL, build, migrations from empty, dependency and secret scan. Three languages, both themes. No outside service is called in CI.

## 2. What must be proven, by pull request

| PR | Must be proven |
|---|---|
| 2 Email | [Section 5](#5-email-and-sessions). An unverified account can do nothing, also through the API. Links work once, expire, and fail for another account. Known and unknown addresses get the same answer in the same time. Limits hold. Email change needs the new address. Mail server down or limit reached. Three languages. Nothing is sent outside in CI |
| 2 Sign-in | Every role is denied what it should not do. Another customer's data returns "not found". Staff and customer sessions do not cross. Forged requests fail |
| 3 Settings | Sensitive settings refuse without a fresh sign-in. With second approval on, the same person is refused. A published version cannot change. Restore creates a draft. Two editors do not overwrite each other. Two publications at once: one waits, checks again, and is refused if its preview is out of date. A quote during publishing uses one publication number only. Unsafe values are refused in the form, the API and import. Account limits are respected |
| 4 Ledger | Section 3 |
| 5 Prices | The worked example matches exactly. Thousands of random rules: buy below sell in each level, lowest sell above highest buy, no gain by going round currencies even with zero commission, rounding never against us. Rule order. Preview equals result. A customer price never appears in a public or cached answer. Stale, failed, conflicting, jumping and malformed sources. No automatic move to another market |
| 5 Commission | Both sides have a rule: only the measured side counts, in every cell. A pair rule measures its own side. An any-currency rule with a threshold is refused. 999.99, 1,000.00 and 1,000.01, and the same for TRY, EUR and a currency without decimals. All nine places in the order. Overlapping rules refused. No rule means zero. Minimum, maximum, rounding. Preview equals result. A later rule change leaves old requests alone |
| 5 Schedule | Open, closed, holiday, both clock changes, opening moment. Overrides. Suspended price still ages. A refresh never changes a promised price. Call limit of the source respected |
| 5 Validity | Every place in the rule order. Range edges and overlaps. Each market condition, and changes exactly at a border. Volatile on and off. No default: quotes refused. No duration exists in the code. Preview equals result |
| 6 KYC and accounts | Wrong file type with a safe name, huge image, damaged file, metadata removed, no access without the open case, every view recorded, missing screening blocks approval. Name difference blocks an account |
| 7 Purchase | Section 4 |
| 8 Telegram | Fake server returns success, 429, refusal, 5xx, timeout before and after sending. Crash before and after each send, and two workers at once: an alert leaves at most twice. No sensitive data in any message. Support links refuse unsafe addresses such as `javascript:` |
| 9 Operation | Fresh start from the guide. Restore from backup. Production refuses sandbox mode |
| 10 Conversion, withdrawal | Two requests for the same money: one wins. Both sides or nothing. Cancel at every step. Uncertain never releases money. [Sections 4b and 4c](#4b-payouts-and-refunds) |
| 11 Crypto | Two people claim at once. A sending claim never expires. Crash after claim. Same transaction twice. Changed address. Both ways to pay |
| 12 Channel | A timeout, crash or second worker never causes a second post. Both clock changes. A private level cannot reach a public channel without approval |
| 13 Reports | Every total equals the ledger. Screen equals export. Day limits in the chosen time zone. Hidden formulas are made harmless. Planted differences are found |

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
| Counter changed on purpose | Daily check finds it and stops new quotes |

### 4b. Payouts and refunds

Refund records in PR 7. Sending in PR 10, crypto in PR 11.

| Case | Expected |
|---|---|
| Two people start the same payout | One attempt |
| New attempt while one is open or uncertain | Refused |
| "Not sent" without statement, pending list or fresh sign-in | Refused |
| Partial, too much, wrong account | Exact entries from [LEDGER.md](LEDGER.md#6-payouts-that-go-wrong) |
| Returned after completion, also twice | Credited once. Sum never above the payout |
| Refund above what is left of the bank transaction, or two refunds at once | Refused |
| Daily limit reached, or comparison too old | Refused, owners alerted |
| Outgoing bank line without an attempt | Critical alert |

### 4c. Bank recall, PR 10

Cases A to G of [LEDGER.md](LEDGER.md#4-when-a-bank-takes-money-back) with exactly those entries. Also: recall at the same moment as a withdrawal starts (one waits, no wallet below zero), notice without debit (no entry), write-off by someone who is not an owner (refused), payment after write-off.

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

## 6. Interface

- RTL and theme screenshots compared for each release. Persian and Latin digits accepted.
- WCAG 2.2 AA: contrast, keyboard, focus, screen reader on sign-up, purchase and approval. Widths 390, 834 and 1360 px. 200% zoom. Reduced motion.
- A non-technical person tries the admin. Where they stop is a defect.

## 7. Before real money

Load including the exposure counters, outside security test, a simulated month of bank movements, server loss, full timed restore, outside ledger review, and a rehearsal of an uncertain transfer.
