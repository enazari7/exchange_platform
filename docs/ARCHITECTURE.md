# Architecture

Status: preferred in principle by the owner. The exact dependency list waits for D-16.

## 1. Principles

1. **One ledger**, inside our own PostgreSQL.
2. **Build the exchange rules, reuse the rest.**
3. **No crypto keys anywhere in the platform.**
4. **A setting is data, not code**, and it is versioned.
5. **Stop when in doubt.** Missing or stale data refuses the action.
6. **Fewest parts.** Six containers run the first release.

## 2. System view

```mermaid
flowchart LR
  U[Customer] --> CA
  ST[Staff] --> CA
  subgraph SRV[Owner's server, Docker Compose]
    CA[Caddy<br/>TLS and routing]
    W[Web: Next.js<br/>no secrets]
    AD[Admin: static React<br/>separate address]
    API[API: NestJS]
    WK[Worker: same code]
    KC[Keycloak<br/>customer and staff realms]
    PG[(PostgreSQL)]
    F[(Encrypted files)]
  end
  CA --> W & AD & API & KC
  W --> API
  API --> PG & F & KC
  WK --> PG
  WK --> R[Rate sources]
  WK --> T[Telegram, email]
  OP[Operator] -.->|sends crypto outside the platform| X[External wallet or venue]
```

The containers are Caddy (which also serves the static admin files), web, API, worker, Keycloak and PostgreSQL.

## 3. Stack

| Concern | Choice | Why this and not something else |
|---|---|---|
| Public and customer site | Next.js 16.5 or later | Search-friendly pages, three languages. Holds no secrets |
| Admin | React with Vite, separate address | Static files, small attack surface. Uses the MIT [shadcn-admin](https://github.com/satnaing/shadcn-admin) layout |
| API and worker | NestJS 12, one codebase, two processes | Modules, permissions and API description built in |
| Database | PostgreSQL 18 | Ledger, jobs, configuration and outbox in one place |
| Data access | Prisma 7, plus SQL functions for the ledger | Prisma 8 became stable only this month. Confirm on Day 1 |
| Jobs and schedules | pg-boss | No Redis |
| Rates in the browser | HTTP polling with caching | No WebSocket |
| Identity | Keycloak 26.8.4 or later, standard theme with our colours | Reset, sessions, second factor and roles ready-made |
| Forms and rules | React Hook Form with Zod 4 | One schema for form, API and import |
| Interface | shadcn/ui, Tailwind, next-intl, next-themes | RTL and both themes |
| Telegram | grammY | Small library |
| Files | Encrypted volume behind a storage interface | MinIO's repository is [archived](https://github.com/minio/minio). S3 can be added later |
| Proxy | Caddy | Automatic certificates |
| Deployment | Docker Compose, images pinned by digest | Enough for one or two servers |
| Monitoring | Uptime Kuma on a second server, Beszel, structured logs | Free and small |

**Keycloak is the one heavy part.** Its documentation gives [1,250 MB as a base](https://www.keycloak.org/high-availability/single-cluster/concepts-memory-and-cpu-sizing) with 10,000 cached sessions, and it needs prompt security updates. **Strongest argument against:** Better Auth runs inside the API, needs no extra service, and would save perhaps half a day in the first release. We still choose Keycloak. It keeps passwords out of our financial code, and moving users later means password and second-factor resets. If the server has less than 6 GB of free memory, tell us before Day 1 and we will use Better Auth.

**Not used:** Redis, BullMQ, WebSocket, a CMS, a low-code tool, n8n, Coolify, Kubernetes, a message broker, an external ledger, any custody or chain service.

```
apps/web  apps/admin  apps/api
packages/ui  packages/contracts  packages/money  packages/i18n
infrastructure/  docs/
```

## 4. Modules

| Module | Owns | Phase |
|---|---|---|
| identity, access | Sessions, permissions, eligibility | 1 |
| configuration | Drafts, versions, approvals of settings | 1 |
| audit | Append-only record | 1 |
| notify | Outbox, Telegram, email | 1 |
| rates | Sources, checks, snapshots | 1 |
| publishing | Channel schedules and posts | 1 |
| kyc | Cases, documents, limits | 1 |
| requests | Quotes, requests, fulfilment | 1 |
| content | Website text, FAQ, banners | 1 |
| ledger | Accounts, journals, holds | 3 |
| fiat | Bank lines, deposits, withdrawals, reconciliation | 4 |
| compliance | Screening, monitoring, retention | 7 |

Modules talk through their public functions, never through each other's tables. That is what allows growth without a rewrite.

## 5. Money

- Amounts are whole numbers in the smallest unit, stored as `NUMERIC(38,0)` and handled as `BigInt`. Rates are exact decimals.
- Every journal sums to zero per asset. Only SQL posting functions can write the ledger.
- A hold is a journal from `available` to `held`.
- Mistakes are corrected with a new, approved journal. History is never edited.
- Crypto never appears as a customer balance. The company's own coins are tracked as inventory records for accounting, not as wallets.

**Buying 500 USDT for 22,125.00 TRY, paid from balance**

| Step | Account | Debit | Credit |
|---|---|---|---|
| Accepted | Customer TRY available | 22,125.00 | |
| | Customer TRY held | | 22,125.00 |
| Closed | Customer TRY held | 22,125.00 | |
| | Crypto sales clearing | | 21,975.00 |
| | Fee income | | 150.00 |

If refused, the hold is reversed in full.

**Before Phase 3 there is no ledger, so there are no balances on screen.** The first release records requests and simulated payment confirmations, labelled as such. This keeps a half-built ledger out of a rushed release.

## 6. Requests and fulfilment

```mermaid
stateDiagram-v2
  [*] --> awaiting_payment: quote accepted
  awaiting_payment --> paid: staff confirm payment
  awaiting_payment --> expired: window ended
  awaiting_payment --> cancelled: by customer
  paid --> approved: second person
  paid --> refused: refund or release
  approved --> sending: one operator claims
  approved --> refused: refund or release
  sending --> sent: reference recorded
  sending --> uncertain: any doubt
  uncertain --> sent: proven sent
  uncertain --> approved: proven not sent, by a second person
  sent --> completed: another person checks it
```

A late payment on an expired request is kept as an unmatched payment. The customer gets a new price or a refund.

| Danger | Protection |
|---|---|
| Two operators send | One claim per request, enforced by the database. The operator claims **before** sending |
| Same operator sends twice | After claiming, the only buttons are "Record as sent" and "I am not sure". There is no "send again" |
| Uncertain result | `uncertain` blocks everything. A second person must attach evidence, such as the wallet history or explorer, to release it |
| Same transaction used for two requests | Unique network and transaction reference |
| Address changed | Locked at acceptance. The approval stores a fingerprint of address, network, amount and price, and any difference stops the claim |
| Wrong address | Format and checksum check per network, a warning, and a visible flag on first use |
| One dishonest person | Payment check, approval and sending are separated. The person who sends cannot close |
| Forgotten request | Alerts by age. A claim does not expire by itself, because the crypto may have been sent |

**What software cannot do here:** it cannot stop an operator from sending twice from an external wallet. Before real money, that wallet or venue account must require its own second approval, have limits and a list of allowed addresses, and be reconciled daily. The company also needs a written rule for who holds access. The platform holds no keys, but **the company's own stock still needs safe keeping**.

## 7. Configuration, rates and Telegram

[ADMIN-CONFIGURATION.md](ADMIN-CONFIGURATION.md) and [RATES-AND-TELEGRAM.md](RATES-AND-TELEGRAM.md). Events for Telegram are saved in the same transaction as the change that caused them.

## 8. Identity

- Two realms: customers and staff. The realm setup is a file in the repository without secrets.
- Staff must use a second factor: an authenticator app in the first release, passkeys before real personal data.
- The API runs the sign-in flow. The browser gets only an HttpOnly session cookie.
- Keycloak says who someone is. Phoenix decides what they may do.

## 9. Environments

Development on any machine with Docker. Staging on the owner's server, behind access control, with synthetic data. Production is separate, with its own credentials, and nothing is deployed there before the gates.

**Backups:** encrypted, nightly at first, to a second server. A restore is tested before Day 10 and on a schedule after that. Continuous archiving (pgBackRest) starts with the ledger in Phase 3.

**One server is a single point of failure.** That is acceptable for staging. Decide on a standby before real money (D-15).

## 10. Extension points

Kept as interfaces, with nothing built behind them: rate source, KYC provider, file storage, message channel, fulfilment method. A future custody provider would be a new fulfilment method.

## 11. What would change this design

| Trigger | Response |
|---|---|
| Server short of memory | Better Auth instead of Keycloak, before Day 1 |
| Rates needed faster than once a second | Add streaming |
| Real documents at volume | S3-compatible storage and malware scanning |
| Custody approved (Phase 20 or later) | New project phase with its own security review |
