# Conceptual data model

This describes the model. It is not a migration.

## 1. Ledger

| Table | Purpose | Key rules |
|---|---|---|
| `assets` | Code, kind, decimal places | Precision never changes once used |
| `ledger_accounts` | One owner, one asset, one purpose | Purposes: customer available, customer held, treasury bank, treasury custody, FX position, clearing, fee revenue, network cost, rounding, suspense |
| `ledger_journals` | One business event | Unique idempotency key. References what caused it. Immutable |
| `ledger_entries` | Signed integer amount on one account | Sum per journal per asset is zero, checked at commit. Immutable |
| `ledger_balances` | Current balance per account | Updated only by the posting function, in the same transaction |
| `holds` | Lifecycle of a reserved amount | active, settled, released. Each change points to a journal |

Rules enforced **by the database**, not only by code:

1. `NUMERIC(38,0)` smallest units. No floating point, no 64-bit integers.
2. A customer available or held balance cannot go below zero.
3. The application role cannot insert, update or delete ledger rows. It can only call posting functions.
4. A journal cannot be posted twice for the same key.
5. Reversal is a new journal that references the original. A journal can be reversed once.

**Changed from the first baseline.** Available was defined as posted balance minus active holds. Now a hold is itself a journal between two accounts. There is one rule for every balance change, and no query can forget to subtract a hold.

Self-checks, run on a schedule and before every release: entries sum to zero per journal and asset, stored balances equal the sum of entries, active holds equal the held accounts.

## 2. Business tables

| Area | Tables |
|---|---|
| People | `customers`, `staff`, `sessions`, `roles`, `permissions`, `kyc_cases`, `eligibility_rules`, `screening_results` |
| Approvals | `approval_requests`, `approval_decisions`, `approval_policies` |
| Rates | `rate_sources`, `rate_source_licences`, `rate_observations`, `rate_snapshots`, `rate_overrides`, `pairs`, `spread_policies` |
| Exchange | `quotes`, `orders` |
| Treasury | `treasury_positions`, `exposure_limits`, `hedge_trades` |
| Fiat | `bank_accounts`, `bank_lines`, `fiat_deposits`, `withdrawals` |
| Crypto | `networks`, `deposit_addresses`, `chain_transactions`, `destinations` |
| Control | `idempotency_keys`, `provider_events`, `outbox`, `reconciliation_runs`, `reconciliation_items`, `limits`, `fee_schedules` |
| Messages | `notification_destinations`, `notification_rules`, `notification_deliveries`, `channel_schedules`, `channel_posts` |
| Service | `support_cases`, `audit_log` |

Identity credentials live in Keycloak, in a separate database. IP subscription tables were removed from this database (D-3).

## 3. Rules that prevent loss

| Rule | Mechanism |
|---|---|
| A quote executes once | Unique `orders.quote_id` |
| An on-chain deposit is credited once | Unique network, transaction and output or log index |
| A bank line is matched once | Unique bank account, bank reference, value date and amount, plus manual duplicate review |
| A provider event is processed once | Unique provider and event ID |
| A maker cannot approve | Check that decision actor differs from request actor |
| Approval matches what was reviewed | The approval stores a hash of the request. Any edit cancels it |
| One channel post per slot | Unique destination and scheduled slot |
| Snapshots do not change | No update or delete rights |

## 4. Concurrency

Lock balance rows in ascending account order, then check, then write. Retry only on serialization failure or deadlock, with a limit. Concurrent first use of a new account must be tested: a commercial ledger vendor [fixed exactly this race](https://github.com/formancehq/ledger/tags) in December 2026. Create the balance row in its own statement, then lock and read it. Doing both in one statement can read an old zero.

## 5. Chain reorganisation

A transaction is `seen`, then `confirmed`, then `credited`. If a credited transaction disappears, the customer is restricted, a reversal is proposed for approval, and an alert is sent. A shortfall goes to a receivable account. It never becomes a negative customer balance.

## 6. Retention and audit

- The audit log is append-only, redacted, and copied daily to write-once storage.
- KYC images stay with the provider where possible. We store the result and a reference.
- Retention periods depend on jurisdiction (D-6). Financial records and personal data follow different schedules.

## 7. Migrations

Forward-only, reviewed, reproducible from empty, and safe to run while the previous version is live. A ledger migration needs a rehearsal on a restored copy.
