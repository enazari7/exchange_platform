# Testing

## 1. Every pull request

Formatting, lint, types, unit tests, integration tests against real PostgreSQL, build, migrations from empty, dependency and secret scans. End-to-end tests cover critical flows. Tests are not disabled to pass.

## 2. Ledger (Phase 3)

Property-based tests generate random sequences of operations and check that:

1. Every journal sums to zero per asset.
2. Stored balances equal the sum of entries.
3. No customer balance goes below zero.
4. Replaying any request changes nothing.
5. Reversing a journal restores the earlier balances.

Concurrency tests run parallel requests on the same account: overspending, hold and release together, first use of a new account, deadlock. Precision tests use amounts above 64 bits and 18 decimal places. Permission tests prove that the application role cannot write to ledger tables.

These tests are the condition for keeping our own ledger. If they cannot be maintained, the ledger decision reopens.

## 3. Failure tests

| Area | Cases |
|---|---|
| Exchange | Expired quote, stale rate, moved rate, low inventory, double confirm, crash between steps |
| Fiat | Duplicate bank line, partial amount, third-party sender, recall, maker tries to approve, request edited after approval |
| Crypto | Forged and replayed webhook, wrong network, below minimum, reorganisation after credit, timeout on send, provider and chain disagree |
| Access | Other customer's resource, missing step-up, revoked session, CSRF, staff session on customer route |

## 4. Rates and Telegram

**Phase 1:** event creation, delivery to a fake server, verified destinations, redaction, 429 with wait time, bounded retries, duplicate suppression, timeout after send. No production token in CI.

**Phase 4A:** malformed, stale and outlying prices, fallback order, override expiry, **same snapshot version on website and channel**, time zones and daylight-saving changes, pause, unlicensed source blocked from a surface, skipped post when stale, unconfirmed post not repeated.

## 5. Interface

English, Persian and Turkish. RTL screenshots compared per release. Persian and Latin digits accepted in amounts. WCAG 2.2 AA checks, keyboard only, screen reader on the exchange and withdrawal flows, 390 px width, 200% zoom, reduced motion.

## 6. Before launch

Load, penetration, provider outage, database failover, full restore, reconciliation over a simulated month, independent ledger review. Record commands, results and failures. A test that was not run is reported as not run.
