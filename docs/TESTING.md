# Testing

A test that was not run is reported as not run. Tests are never disabled to pass.

## 1. Every pull request

Format, lint, types, unit and integration tests against real PostgreSQL, build, migrations from empty, dependency and secret scan. Three languages, both themes. No outside service is called in CI.

## 2. What must be proven, by pull request

| PR | Must be proven |
|---|---|
| 2 Email | An unverified account can do nothing, also through the API. Links work once, expire, and fail for another account. Known and unknown addresses get the same answer in the same time. Limits hold. Email change needs the new address. Mail server down or limit reached. Three languages. Nothing is sent outside in CI |
| 2 Sign-in | Every role is denied what it should not do. Another customer's data returns "not found". Staff and customer sessions do not cross. Forged requests fail |
| 3 Settings | Sensitive settings refuse without a fresh sign-in. With second approval on, the same person is refused. A published version cannot change. Restore creates a draft. Two editors do not overwrite each other. Unsafe values are refused in the form, the API and import. Account limits are respected |
| 4 Ledger | Section 3 |
| 5 Prices | The worked example matches exactly. Thousands of random rules: buy below sell in each level, lowest sell above highest buy, no gain by going round currencies even with zero commission, rounding never against us. Rule order. Preview equals result. A customer price never appears in a public or cached answer. Stale, failed, conflicting, jumping and malformed sources. No automatic move to another market |
| 5 Commission | 999.99, 1,000.00 and 1,000.01, and the same for TRY, EUR and a currency without decimals. All nine places in the order. Overlapping rules refused. No rule means zero. Minimum, maximum, rounding. Preview equals result. A later rule change leaves old requests alone |
| 5 Schedule | Open, closed, holiday, both clock changes, opening moment. Overrides. Suspended price still ages. A refresh never changes a promised price. Call limit of the source respected |
| 5 Validity | Every place in the rule order. Range edges and overlaps. Each market condition, and changes exactly at a border. Volatile on and off. No default: quotes refused. No duration exists in the code. Preview equals result |
| 6 KYC and accounts | Wrong file type with a safe name, huge image, damaged file, metadata removed, no access without the open case, every view recorded, missing screening blocks approval. Name difference blocks an account |
| 7 Purchase | Section 4 |
| 8 Telegram | Fake server returns success, 429, refusal, 5xx, timeout before and after sending. No sensitive data in any message. Support links refuse unsafe addresses such as `javascript:` |
| 9 Operation | Fresh start from the guide. Restore from backup. Production refuses sandbox mode |
| 10 Conversion, withdrawal | Two requests for the same money: one wins. Both sides or nothing. Cancel at every step. Uncertain never releases money. Returned payout |
| 11 Crypto | Two people claim at once. A sending claim never expires. Crash after claim. Same transaction twice. Changed address. Both ways to pay |
| 12 Channel | Never repeats by itself. Both clock changes. A private level cannot reach a public channel without approval |
| 13 Reports | Every total equals the ledger. Screen equals export. Day limits in the chosen time zone. Hidden formulas are made harmless. Planted differences are found |

## 3. Ledger

Random sequences of operations must always keep these true: each journal sums to zero per currency, stored balances equal entries, no customer balance below zero, a repeated command changes nothing, a reversal restores the balance. Then the same in parallel, with amounts above 64 bits, with toman and rial input, and with an application role that tries to write directly.

These tests are the condition for keeping our own ledger.

## 4. Settlement

| Case | Expected |
|---|---|
| Same request approved from the website and a simulated Telegram channel at the same moment | One credit. The second is told who completed it |
| The same button pressed twice, or a retry after a lost answer | One credit, same answer |
| Server stops between any two steps | Everything or nothing |
| Settle after cancel or expiry | Refused. Money goes to "unmatched" |
| Same bank reference on two requests | Second refused |
| Too little, too much | As in the [validity rules](WORKFLOWS.md#3-price-validity) |
| Rate, price rule, commission rule or validity rule changed after acceptance | The accepted deal is unchanged |
| Paid one second before, at and after the deadline, checked days later | Before and at: agreed price. After: late payment |
| Late payment without an answer from the customer | Nothing credited |
| Payment details sent late | Minimum time given, never beyond the longest hold |
| Extension by two people, after the end, beyond the limit | One move, refused, refused |
| Two administrators approve at the same moment, one-person rule | One credit, one commission |
| Claim ends or is taken over while the first person presses approve | One result. The other is told |
| Second approval switched on | A second, different person is required |
| Bank recall after the money was spent | Reversal recorded, wallet blocked, alert. No silent negative |

The Telegram side is simulated from PR 7, so the rule is proven before real Telegram approval exists.

## 5. Interface

- RTL and theme screenshots compared for each release. Persian and Latin digits accepted.
- WCAG 2.2 AA: contrast, keyboard, focus, screen reader on sign-up, purchase and approval. Widths 390, 834 and 1360 px. 200% zoom. Reduced motion.
- A non-technical person tries the admin. Where they stop is a defect.

## 6. Before real money

Load, outside security test, a simulated month of bank movements, server loss, full timed restore, outside ledger review, and a rehearsal of an uncertain transfer.
