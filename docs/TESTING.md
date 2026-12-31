# Testing

A test that was not run is reported as not run. Tests are never disabled to pass.

## 1. Every pull request

Format, lint, types, unit and integration tests against real PostgreSQL, build, migrations from empty, dependency and secret scan. Three languages, both themes. No outside service is called in CI.

## 2. First release

| Area | Must be proven |
|---|---|
| Access | Every role is denied what it should not do. Another customer's data returns "not found". Staff and customer sessions do not cross. Forged requests fail |
| Configuration | Nobody approves their own change. A published version cannot change. Restore creates a draft. Two editors do not overwrite each other. Unsafe values are refused in the form, the API and import |
| Money | The worked example matches exactly. Thousands of random settings: buy stays below sell, rounding never favours the wrong side, preview equals result |
| Rates | Stale, failed, conflicting, jumping and malformed sources. Manual rate ends on time. Website, channel and quote show the same snapshot number |
| Quotes | Expired, used twice, two clicks at once, price moved, paused, over limit, not verified |
| Requests | Two operators claim at once: one wins. Crash after claim: nobody else can send. Uncertain blocks. Same transaction reference twice is refused. Terms cannot change after acceptance |
| KYC | Wrong file type with a safe name, huge image, damaged file, metadata removed, no access without the open case, every view recorded, missing screening blocks approval |
| Telegram | Fake server returns success, 429, refusal, 5xx, timeout before and after sending. The channel never repeats by itself. No sensitive data in any message. Both clock changes |
| Operation | Fresh start from the guide. Restore from backup. Production refuses simulation |

## 3. Ledger, Phase 3

Random sequences of operations must always keep these true: each journal sums to zero per asset, stored balances equal entries, no customer balance below zero, a repeated request changes nothing, a reversal restores the balance. Then the same in parallel, with amounts above 64 bits, and with an application role that tries to write directly.

These tests are the condition for keeping our own ledger.

## 4. Fiat, Phase 4

Duplicate bank line, partial amount, other person's account, recall, late payment, request changed after approval, a month of reconciliation with planted errors.

## 5. Interface

- RTL and theme screenshots compared for each release. Persian and Latin digits accepted.
- WCAG 2.2 AA: contrast, keyboard, focus, screen reader on sign-up, purchase and approval. Widths 390, 834 and 1360 px. 200% zoom. Reduced motion.
- A non-technical person tries the admin. Where they stop is a defect.

## 6. Before real money

Load, outside security test, server loss, full timed restore, outside ledger review, and a rehearsal of an uncertain transfer.
