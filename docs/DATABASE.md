# Conceptual data model

This describes the model. It is not a migration.

## 1. Tables

| Area | Tables | PR |
|---|---|---|
| People | `customers`, `staff`, `sessions`, `staff_roles` | 2 |
| Settings | `config_revisions` (kind, key, version, state, content, author, approver, reason, times) | 3 |
| Audit and jobs | `audit_log`, `outbox`, `idempotency_keys`, pg-boss tables | 1, 3 |
| Company accounts | `company_accounts`, `company_account_usage` | 3 |
| Ledger | Section 2 | 4 |
| Rates and prices | `rate_observations`, `rate_snapshots`, `price_levels`, `customer_price_level` (with history) | 5 |
| KYC | `kyc_cases`, `kyc_documents`, `kyc_decisions`, `document_views` | 6 |
| Customer accounts | `customer_bank_accounts`, `bank_account_checks` | 6 |
| Requests | `quotes`, `requests`, `request_claims`, `request_commissions`, `request_events`, `approvals`, `payment_instructions`, `receipts`, `settlements` | 7 |
| Payouts | `payouts` for withdrawals and crypto, with claim, reference and proof | 10, 11 |
| Email | `email_deliveries` (template, state, attempts, no content) | 2 |
| Telegram | `notification_destinations`, `notification_deliveries`, `channel_posts` | 8, 12 |
| Reports | `bank_balances`, `reconciliation_items`, `expenses`, `stock_lots`, `profit_rules` | 13 |
| Compliance | `screening_results`, `monitoring_alerts` | 16 |

Currencies, pairs, sources, price rules, commission rules, validity rules, market calendars, refresh schedules, approval rules, support links, limits, templates, KYC rules, account field lists, FAQ and banners are kinds of `config_revisions`. There is no separate settings table to keep in step.

**A request stores its price evidence:** source, market, reference buy and sell, snapshot number, price level, rule version, adjustments, accepted price, time of acceptance, validity rule and version, market condition, deadline with its limits, any later price the customer accepted, and settlement price. Its commission is one row in `request_commissions` with the [fields listed there](COMMISSIONS.md#7-charged-once), also when it is zero.

Identity credentials live in Keycloak's own database. Files live on the encrypted volume. The database keeps a random file name, a checksum and the encryption key reference. Bank account numbers are encrypted, with only the last digits readable in lists.

## 2. Ledger

| Table | Key rules |
|---|---|
| `assets` | Decimals never change once used. IRR has none and is stored in rial |
| `ledger_accounts` | One owner, one asset, one purpose: customer available, customer reserved, company bank, currency position, commission income, expense, rounding, unmatched money |
| `ledger_journals` | One event, unique key per request and step, immutable |
| `ledger_entries` | Sum per journal and asset is zero, checked at commit |
| `ledger_balances` | Written only by the posting function |
| `reservations` | Active, used or released. Each change points to a journal |

Enforced by the database: `NUMERIC(38,0)`, no negative customer balance, no direct writes by the application, no duplicate key, one reversal per journal.

There are **no** tables for crypto balances, deposit addresses or keys.

## 3. Rules that prevent loss or duplicates

| Rule | Mechanism |
|---|---|
| A quote is accepted once | Unique `requests.quote_id` |
| A wallet is credited once per request | Unique journal key on request and step, plus the request lock |
| One bank payment settles one request | Unique company account and bank reference. Near duplicates go to a person |
| A receipt is not used twice | Unique file checksum, warning to staff |
| One person sends a payout | One active payout per request, taken under a row lock. It has no expiry |
| Two people do not work on one request | One active claim per request, with expiry. A claim never replaces the other rules |
| Commission is charged once | One commission row per request, posted in the settlement journal |
| One commission rule per case | No two active rules for the same service, person, currency and time |
| A transaction serves one request | Unique network and transaction reference |
| Terms never change after acceptance | Columns not updatable by the application role |
| A deadline is only ever moved later | Each move is a new row in `request_events` with reason and person or rule. Extensions stop at the stored limit |
| Approval matches what was seen | Stored fingerprint of the terms |
| Second approval, where switched on | Check that the two people differ |
| Published settings and snapshots never change | No update right on those rows, except the state column of revisions |
| One post per channel and slot | Unique destination and slot |

## 4. Concurrency

Lock accounts in ascending order, check, then write. Retry only on deadlock or serialization failure, with a limit. Test the first use of a new account under load.

## 5. Sandbox and production

The sandbox uses the real ledger with test money. Its database is never copied into production. Production starts empty, and its startup check refuses to run if sandbox mode is on.

## 6. Audit, retention, migrations

- The audit log is append-only and copied off the server daily once real data exists.
- Retention periods are configuration, set after D-6.
- Migrations only move forward, run from empty in CI, and one ledger migration is open at a time.
