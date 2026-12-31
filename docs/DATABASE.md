# Conceptual data model

This describes the model. It is not a migration.

## 1. First release

| Area | Tables |
|---|---|
| People | `customers`, `staff`, `sessions`, `staff_roles` |
| Configuration | `config_revisions` (kind, key, version, state, content, author, approver, reason, times) |
| Audit and jobs | `audit_log`, `outbox`, `idempotency_keys`, pg-boss tables |
| Rates | `rate_observations`, `rate_snapshots` |
| Telegram | `notification_destinations`, `notification_deliveries`, `channel_posts` |
| KYC | `kyc_cases`, `kyc_documents`, `kyc_decisions`, `document_views` |
| Requests | `quotes`, `requests`, `request_events`, `fulfilments`, `simulated_payments` |

Currencies, pairs, margins, limits, schedules, templates, KYC rules, FAQ and banners are all kinds of `config_revisions`. There is no separate settings table to keep in step.

Identity credentials live in Keycloak's own database. Document files live on the encrypted volume. The database keeps a random file name, a checksum and the encryption key reference.

## 2. Ledger, Phase 3

| Table | Key rules |
|---|---|
| `assets` | Decimals never change once used |
| `ledger_accounts` | One owner, one asset, one purpose: customer available, customer held, bank, clearing, fee income, rounding, suspense |
| `ledger_journals` | One event, unique key, immutable |
| `ledger_entries` | Sum per journal and asset is zero, checked at commit |
| `ledger_balances` | Written only by the posting function |
| `holds` | Active, settled or released. Each change points to a journal |

Enforced by the database: `NUMERIC(38,0)`, no negative customer balance, no direct writes by the application, no duplicate key, one reversal per journal.

Phase 4 adds `bank_accounts`, `bank_lines`, `deposits`, `withdrawals`, `reconciliation_runs`, `reconciliation_items`. Phase 7 adds `screening_results`, `monitoring_alerts`.

There are **no** tables for crypto balances, deposit addresses or keys.

## 3. Rules that prevent loss or duplicates

| Rule | Mechanism |
|---|---|
| A quote is accepted once | Unique `requests.quote_id` |
| One person fulfils a request | Unique active `fulfilments.request_id`, taken under a row lock |
| A transaction serves one request | Unique network and transaction reference |
| Terms never change after acceptance | Columns not updatable by the application role |
| Approval matches what was seen | Stored fingerprint of the terms |
| No approving your own change | Check that approver differs from author |
| Published settings and snapshots never change | No update right on those rows, except the state column of revisions |
| One post per channel and slot | Unique destination and slot |
| A bank line is matched once | Unique account, bank reference, date and amount, with manual review of near duplicates |

## 4. Concurrency

Lock accounts in ascending order, check, then write. Retry only on deadlock or serialization failure, with a limit. Test the first use of a new account under load.

## 5. Moving from simulation to the ledger

Simulated requests are deleted with the sandbox database. They are never converted into balances. Production starts empty, and its startup check refuses to run if simulation is enabled.

## 6. Audit, retention, migrations

- The audit log is append-only and copied off the server daily once real data exists.
- Retention periods are configuration, set after D-6.
- Migrations only move forward, run from empty in CI, and one ledger migration is open at a time.
