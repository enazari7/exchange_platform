# Conceptual data model

This describes the model. It is not a migration.

## 1. Tables

| Area | Tables | PR |
|---|---|---|
| People | `customers`, `staff`, `sessions`, `roles`, `role_permissions`, `staff_roles` | 2 |
| Limits, assisted registration | `staff_limits`, `limit_usage`, `assisted_registrations`, `mailbox_checks` (address, method, evidence, person, reason) | 3b |
| Settings | `config_revisions` (kind, key, version, state, content, author, approver, reason, times) | 3 |
| Audit and jobs | `audit_log`, `outbox`, `idempotency_keys`, pg-boss tables | 1, 3 |
| Company accounts | `company_accounts` (bank, cashbox, coin stock) | 3 |
| Room on accounts | `account_usage` (account, period, received, reserved), `account_reservations` (instruction, amount, state: open, may still arrive, ended, with reason) | 7 |
| Publications | `config_publications`: one rising number for each publication, and the revisions in it | 3 |
| Ledger | Section 2 | 4 |
| Rates and prices | `rate_observations`, `rate_snapshots`, `source_health`, `price_levels`, `customer_price_level` (with history) | 5 |
| KYC | `kyc_cases`, `kyc_documents`, `kyc_decisions`, `document_views` | 6 |
| Video | `video_challenges`, `kyc_videos` | 6b |
| Customer accounts | `customer_bank_accounts`, `bank_account_checks` | 6 |
| Requests | `quotes`, `requests`, `request_terms`, `request_claims`, `commission_calculations`, `request_events`, `approvals`, `payment_instructions` (version, state, first opened), `receipts`, `settlements`, `internal_notes` | 7 |
| Trades | `trades`, `trade_legs`: [one trade, one or two legs](TREASURY-AND-PNL.md#one-trade-one-or-two-legs) | 7 |
| Enquiries | `enquiries` (origin, conversation reference, creator, state), manual quotes are rows in `quotes` | 7b |
| Exposure | `exposure_counters`, `exposure_holds` | 7 |
| Incoming money | `bank_transactions`, `payment_allocations` | 7 |
| Restrictions | `customer_restrictions` (what is blocked, reason, case, start, end) | 7 |
| Outgoing money | `payouts` (withdrawal, refund, crypto), `payout_attempts` | Refund records 7, sending 10, crypto 11 |
| Recalls | `recall_cases`, `debt_actions` | 10 |
| Email and notices | `email_deliveries` (template, state, attempts, reason, no content) | 2, 8 |
| Jobs | `automation_state` (last success, next run, failure, paused until) | 9 |
| Telegram | `notification_destinations`, `notification_deliveries`, `channel_posts` | 8, 12 |
| Treasury | `suppliers`, `supplier_deals`, `supplier_movements`, `supplier_completions`, `own_transfers`, `expenses`, `bank_balances`, `reconciliation_items` | 10b |
| Results | `lot_matches`, `report_runs` (rule version, cut-off, totals), `report_equivalents` (price level, currency, rate, snapshot, source, time, rule version, person, version) | 13b |
| Closing rates | `closing_rates` (price level, rate, snapshot), saved once per day and currency | 7 |
| Compliance | `screening_results`, `monitoring_alerts` | 16 |

Currencies, pairs, sources, price rules, commission rules, validity rules, exposure and payout limits, market calendars, refresh schedules, approval rules, support links, limits, templates, notification events, post schedules, report settings (closing time, time zone, price level), KYC and video rules, account field lists, FAQ and banners are kinds of `config_revisions`. There is no separate settings table to keep in step.

**Terms are versioned.** Each accepted or proposed version is one unchangeable row in `request_terms`, with its state and the customer's [acceptance evidence](WORKFLOWS.md#terms-and-proposals). Version 1 is what the customer first accepted.

**Each version stores its price evidence:** source, market, reference buy and sell, snapshot number, price level, rule version, adjustments, accepted price, time of acceptance, validity rule and version, market condition, deadline with its limits and the end of the transit period. Its commission is one row in `commission_calculations` with the [fields listed there](COMMISSIONS.md#7-charged-once), also when it is zero. `settlements` names the final version and its calculation.

**Times are separate columns:** quote expiry, payment deadline, sent (with its basis), booked, checked, end of transit. [Meaning](WORKFLOWS.md#six-different-times)

Identity credentials live in Keycloak's own database. Files live on the encrypted volume. The database keeps a random file name, a checksum and the encryption key reference. Bank account numbers are encrypted, with only the last digits readable in lists.

## 2. Ledger

| Table | Key rules |
|---|---|
| `assets` | Decimals never change once used. IRR has none and is stored in rial |
| `ledger_accounts` | One owner, one asset, one purpose: [full list](LEDGER.md#1-accounts) |
| `ledger_journals` | One event, unique key made of kind and source record (settlement, allocation, attempt, recall), immutable |
| `ledger_entries` | Sum per journal and asset is zero, checked at commit |
| `ledger_balances` | Written only by the posting function |
| `reservations` | Active, used or released. Each change points to a journal |

Enforced by the database: `NUMERIC(38,0)`, no wallet and no customer debt below zero, no direct writes by the application, no duplicate key, one **full** reversal per journal. [No partial reversals](LEDGER.md#7-corrections).

There are **no** tables for crypto balances, deposit addresses or keys.

## 3. Rules that prevent loss or duplicates

| Rule | Mechanism |
|---|---|
| A quote is accepted once | Unique `requests.quote_id` |
| A wallet is credited once per request | One row in `settlements` per request, unique journal key, plus the request lock |
| A bank transaction exists once | Unique company account, direction and bank ID, or the [replacement identity](LEDGER.md#2-bank-transactions-and-allocation). Near duplicates go to a person |
| Money from a bank transaction is used once | Allocated total never above its amount, checked by the database under a lock |
| Refunds, returns and recalls never exceed their source | Running total on the source row, with a check |
| Accepted promises stay within limits | [Counters](WORKFLOWS.md#10-exposure-limits) locked and raised in the acceptance transaction |
| Payment instructions add up | Checked at commit under the request lock: open and received instructions equal the total. Allocations never above instruction or request |
| A sent instruction never changes | No update right except its state. A new version is a new row |
| One enquiry for one conversation | Unique origin and conversation reference. One request per quote |
| A video challenge works once | Unique row, used under lock, bound to case and session |
| The last owner stays | Lock on the owner list, count checked in the same transaction |
| Personal limits hold | `limit_usage` locked and raised in the same transaction |
| A trade exists once | Unique source record and unique journal on `trades`. Legs unique on trade and number, and on trade and currency. One reversal per trade |
| Both legs or none | Checked at commit: one leg with the rial amount of the journal, or two opposite legs with equal base value |
| A leg is matched once | Matched amounts never above the leg, under a lock for each currency |
| A supplier deal never completes too much | Completed part calculated from paid and delivered totals under the deal lock. Unique deal and completion number. Never above the agreed amount |
| An account never promises more room than it has | `account_usage` locked in ID order, checked and raised with the reservations in one transaction. One reservation per instruction. Only money on **its own** account lowers it. It ends once |
| A mailbox is verified only with evidence | `verified` needs a row in `mailbox_checks` with an allowed method. Assisted registration writes none |
| Published results never change | No update right on `report_runs`, its matches, closing rates and equivalents. A rate by hand is a new row |
| A receipt is not used twice | Unique file checksum, warning to staff |
| One person sends a payout | One open row in `payout_attempts` per payout, taken under a row lock. It has no expiry |
| Two people do not work on one request | One active claim per request, with expiry. A claim never replaces the other rules |
| Commission is charged once | One calculation per terms version. Only the final one is posted, in the settlement journal |
| One rule per case | Exclusion constraint: no two active rules for the same service, person, pair or currency, side, amount range and time. For commission and validity rules |
| One active version per setting | Partial unique index on kind and key |
| A transaction serves one request | Unique network and transaction reference |
| Terms never change after acceptance | No update right, except the state of a proposal. One open proposal per request |
| A deadline is only ever moved later | Each move is a new row in `request_events` with reason and person or rule. Extensions stop at the stored limit |
| Approval matches what was seen | Fingerprint of terms version, destination, amount and approval rule version. [Checked again](WORKFLOWS.md#11-when-something-changes-while-a-request-is-open) before execution |
| Second approval, where switched on | Check that the two people differ |
| Published settings and snapshots never change | No update right on those rows, except the state column of revisions |
| One post per channel and slot | Unique destination and slot |

## 4. Concurrency

Isolation, lock order and retries: [LEDGER.md](LEDGER.md#8-database-transactions-and-locks). Publishing settings: [ADMIN-CONFIGURATION.md](ADMIN-CONFIGURATION.md#publishing-at-the-same-time). Test the first use of a new account under load.

## 5. Sandbox and production

The sandbox uses the real ledger with test money. Its database is never copied into production. Production starts empty, and its startup check refuses to run if sandbox mode is on.

## 6. Audit, retention, migrations

- The audit log is append-only and copied off the server daily once real data exists.
- Retention periods are configuration, set after D-6.
- Migrations only move forward, run from empty in CI, and one ledger migration is open at a time.
