# Architecture

Status: revised proposal, pending decision D-1. Evidence and alternatives are in [PLATFORM-EVALUATION.md](PLATFORM-EVALUATION.md).

## 1. Principles

1. **One authoritative ledger**, inside the application's PostgreSQL. No second system holds balances.
2. **Own the core, buy the commodity.** We build quotes, orders, ledger, approvals and reconciliation. We reuse identity, KYC, custody, screening, rates, queueing, support and monitoring.
3. **Assume the web tier can be compromised.** It holds no secrets and makes no decisions.
4. **No network call inside a ledger transaction.** External effects go through an outbox and are reconciled.
5. **Fail closed.** Missing, stale or doubtful data stops the action.
6. **Fewest moving parts.** A component stays only if removing it would cost more.

## 2. System view

```mermaid
flowchart LR
  subgraph Public
    U[Customer browser]
    TG[Public Telegram channel]
  end
  subgraph WZ[Web zone]
    W[Web app: Next.js<br/>no secrets]
  end
  subgraph SZ[Staff zone, behind access proxy]
    A[Admin app: static React]
  end
  subgraph AZ[App zone]
    API[API: NestJS]
    WK[Workers: same code, pg-boss]
    KC[Keycloak<br/>customer and staff realms]
  end
  subgraph DZ[Data zone]
    PG[(PostgreSQL 18<br/>ledger, outbox, jobs)]
    S3[(Private object storage)]
  end
  subgraph Providers
    R[Rate APIs]
    K[KYC and screening]
    C[Custody]
    N[Chain data]
    T[Telegram, email]
  end
  U --> W --> API
  U --> KC
  A --> API
  API --> PG
  API --> S3
  WK --> PG
  API --> KC
  WK --> R & K & C & N & T
  T --> TG
```

Everything in the app zone is one codebase, a modular monolith deployed as two processes: API and workers.

## 3. Stack

| Concern | Choice | Change from the first baseline |
|---|---|---|
| Runtime | Node.js 26 LTS, TypeScript | Versions pinned in Phase 1 after a compatibility check |
| Web app | Next.js 16 for public and customer pages | Kept. Holds no database access or provider keys |
| Admin app | Static React app (Vite), separate origin, behind an access proxy | **Changed.** Was a second shell. No server rendering means less to attack |
| API | NestJS, OpenAPI | Kept |
| Database | PostgreSQL 18, managed, with a synchronous standby and point-in-time recovery | Kept, now specified |
| Data access | Prisma 7 for ordinary tables, plain SQL functions for the ledger | **Changed.** Prisma 8 is days old. The ledger must not depend on an ORM |
| Jobs and schedules | pg-boss, in PostgreSQL | **Changed.** Replaces Redis and BullMQ |
| Live rates in the browser | HTTP polling with caching, or server-sent events | **Changed.** Replaces WebSocket. Indicative rates move every 30 seconds or slower |
| Identity | Keycloak, self-hosted | **New.** The baseline implied building this |
| UI | shadcn/ui on Base UI, TanStack Table, Tailwind, next-intl, Vazirmatn | Made specific |
| Files | S3-compatible private storage, short-lived signed links | Kept |
| Deployment | Docker images pinned by digest. Compose for development and staging, Kamal for production | Made specific. Coolify is rejected for production |

### Repository layout

```
apps/web  apps/admin  apps/api
packages/ui  packages/contracts  packages/money  packages/i18n
infrastructure/  docs/
```

## 4. Modules

| Module | Owns | Must not |
|---|---|---|
| identity | Keycloak integration, sessions, step-up | Store passwords |
| access | Permissions, limits, eligibility | Trust roles sent by a client |
| approvals | Maker-checker requests for every sensitive action | Allow a maker to approve their own request |
| ledger | Accounts, journals, balances, holds | Call the network |
| treasury | Inventory, exposure, coverage, hedging records | Change customer accounts directly |
| rates | Sources, snapshots, overrides | Set executable prices without a spread policy |
| exchange | Quotes, orders | Execute on an expired quote |
| fiat | Bank accounts, deposits, withdrawals | Credit on an uploaded receipt |
| crypto | Custody adapter, addresses, transactions | Hold or see private keys |
| screening | KYC, sanctions, wallet risk, monitoring | Auto-clear a failed or missing check |
| reconciliation | Internal and external comparison | Repair differences silently |
| notify | Outbox delivery to Telegram and email | Carry sensitive data or accept commands |
| support, audit | Cases, append-only audit log | |

## 5. Money

### Ledger
- Double entry. Every journal sums to zero **per asset**.
- Amounts are integers in the asset's smallest unit, stored as `NUMERIC(38,0)` and handled as `BigInt`. A 64-bit column is not enough: it overflows at about 9.2 ETH.
- All writes go through SQL posting functions. The application's database role has no direct insert, update or delete rights on ledger tables.
- Accounts are locked in a fixed order, so concurrent journals cannot deadlock or overdraw.
- A **hold** is a journal that moves value from the customer's `available` account to their `held` account. The hold has its own lifecycle record, but the balance change is always a journal.
- A mistake is fixed with a reversing journal. History is never edited.

### An exchange of 1,000.00 USD for EUR
Fee 5.00 USD, customer rate 0.9180.

| Account | Asset | Debit | Credit |
|---|---|---|---|
| Customer available (liability) | USD | 1,000.00 | |
| Fee revenue | USD | | 5.00 |
| Treasury FX position | USD | | 995.00 |
| Treasury FX position | EUR | 913.41 | |
| Customer available (liability) | EUR | | 913.41 |

Each asset balances on its own. The quote, order, journal and outbox rows commit in **one** transaction.

Calculation order: subtract the fee, apply the rate, round the customer's amount **down** to the asset's precision.

### Treasury risk
A quote with a fixed price is a free option for the customer. Controls:

- Short expiry, set per pair. Starting proposal: 30 seconds for fiat pairs, 15 seconds for pairs with BTC or ETH.
- A cap on open quotes per customer and on total open quote exposure per asset.
- At execution, the order is refused if the current rate has moved past a set tolerance. The customer sees why and gets a new quote.
- Spread must cover hedge cost. Entry-tier taker fees at major venues are 0.40% to 0.80%.
- Wider spread or a pause while fiat markets are closed.
- **Coverage** (treasury assets divided by customer liabilities, per asset) is calculated continuously. Below 100%, exchange into that asset stops and an alert is sent.

### Money leaving the system
```mermaid
stateDiagram-v2
  [*] --> requested: amount held
  requested --> review
  review --> approved: second person approves
  review --> rejected: hold released
  requested --> cancelled: by customer, hold released
  approved --> sending
  sending --> completed: confirmed, hold settled
  sending --> failed: proven not sent, hold released
  sending --> unknown: timeout or conflicting answer
  unknown --> completed: reconciled as sent
  unknown --> failed: reconciled as not sent
```
`unknown` never retries by itself and never releases the hold.

### Money entering the system
- **Crypto:** a webhook is only a hint. The worker verifies its signature over the raw body, reads the transaction again from the custodian, checks it against an independent chain source, waits for the required confirmations, screens the source, then credits once. The unique key is network, transaction and output or log index.
- **Fiat:** staff record a bank line, match it to a reference, and a second person approves the credit.

## 6. Custody

- The provider holds keys in its MPC or HSM system. No Phoenix service, database or log ever contains one.
- Phoenix owns the address book, limits, approvals, ledger and reconciliation.
- Withdrawals are approved twice: by Phoenix, then by the provider's own policy engine with its own approver. Compromise of our API alone must not be enough to move funds.
- Hot balance is capped. The rest sits in cold or higher-approval custody.
- Every provider call carries our own unique reference.

## 7. Rates and Telegram

Rate workers write immutable, versioned snapshots. The website, the channel and the quote engine all read those snapshots and never call a rate API themselves. Notifications are written to an outbox in the same transaction as the event, then delivered by a worker. See [RATES-AND-TELEGRAM.md](RATES-AND-TELEGRAM.md).

## 8. Identity

- Two Keycloak realms: customers and staff. Staff sign in with passkeys only.
- The API runs the OIDC flow and issues an opaque, HttpOnly session cookie. The browser never holds tokens.
- Withdrawals, new destinations and security changes need step-up authentication.
- Keycloak proves who someone is. **Phoenix** decides what they may do. Financial permissions and approval rules live in the application.

## 9. Environments

Development, test, staging and production are separate, with separate credentials, databases and provider accounts. Staging sits behind access control, because a public Turkish site may itself have legal effect ([COMPLIANCE.md](COMPLIANCE.md)). Nothing is deployed to production before the launch gates.

Recovery targets to confirm: lose no committed ledger entry if one node fails, and restore service within 4 hours after losing the region. **[Proposed]**

## 10. What would change this design

| Trigger | Response |
|---|---|
| Sustained ledger load above what one PostgreSQL primary can serve | Evaluate TigerBeetle |
| Nobody can own weekly Keycloak patching | Reconsider a hosted identity service |
| Regulator requires a named vendor, local hosting or certified HSM | Vendor and hosting choices reopen. The adapters limit the impact |
| Price updates needed faster than about once a second | Add WebSocket |
