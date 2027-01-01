# Architecture

Rebuilt around the final requirements: an online exchange office with wallets, not a trading platform. The component list waits for D-16.

## 1. Principles

1. **One ledger**, inside our own PostgreSQL.
2. **Build the exchange rules, reuse the rest.**
3. **No crypto keys anywhere in the platform.**
4. **A setting is data, not code**, and it is versioned.
5. **Stop the automatic step when in doubt, never the office.** Missing or stale data refuses the action and offers [a manual way](OPERATIONS.md).
6. **Fewest parts.** Seven containers run everything in v1.
7. **One service per action.** The website, the admin and later Telegram send the same command to the same code.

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
    MD[Video conversion<br/>no network, no keys]
  end
  CA --> W & AD & API & KC
  W --> API
  API --> PG & F & KC
  WK --> PG
  WK --> MD
  WK --> R[Rate sources]
  WK --> T[Telegram, email]
  KC --> T
  OP[Staff] -.->|bank transfers and crypto, outside the platform| X[Bank, external wallet]
```

The containers are Caddy (which also serves the static admin files), web, API, worker, Keycloak, PostgreSQL, and a small one for [converting videos](KYC.md#recording), without network or database.

## 3. Stack

| Concern | Choice | Why this and not something else |
|---|---|---|
| Public and customer site | Next.js 16.5 or later | Search-friendly pages, three languages. Holds no secrets |
| Admin | React with Vite, separate address | Static files, small attack surface. Built with [shadcn-admin-kit](https://github.com/marmelab/shadcn-admin-kit) (MIT), which brings lists, filters, forms, export and access checks |
| API and worker | NestJS 12, one codebase, two processes | Modules, permissions and API description built in |
| Database | PostgreSQL 18 | Ledger, jobs, configuration and outbox in one place |
| Data access | Prisma 7, plus SQL functions for the ledger | Prisma 8 became stable only this month. Confirm in PR 1 |
| Jobs and schedules | pg-boss | No Redis |
| Rates in the browser | HTTP polling with caching | No WebSocket |
| Identity | Keycloak 26.8.4 or later, standard theme with our colours | Reset, sessions and second factor ready-made |
| Staff permissions | Own tables, enforced with `@nestjs/authorization` | [One list of rights](PERMISSIONS.md#1-two-questions-two-systems), closed by default |
| Forms and rules | React Hook Form with Zod 4 | One schema for form, API and import |
| Excel export | ExcelJS on the server | Mature. Last release December 2024, so it stays behind one small module |
| Interface | shadcn/ui, Tailwind, next-intl, next-themes | RTL and both themes |
| Telegram | grammY | Small library |
| Email | SMTP, first provider Resend | One route for Keycloak and the API. Replaceable by settings |
| Files | Encrypted volume behind a storage interface | MinIO's repository is [archived](https://github.com/minio/minio). S3 can be added later |
| Proxy | Caddy | Automatic certificates |
| Deployment | Docker Compose, images pinned by digest | Enough for one or two servers |
| Monitoring | Uptime Kuma on a second server, Beszel, structured logs | Free and small |

**Keycloak is the one heavy part.** Its documentation gives [1,250 MB as a base](https://www.keycloak.org/high-availability/single-cluster/concepts-memory-and-cpu-sizing) with 10,000 cached sessions, and it needs prompt security updates. **Strongest argument against:** Better Auth runs inside the API, needs no extra service, and would save perhaps half a day. We still choose Keycloak. It keeps passwords out of our financial code, and moving users later means password and second-factor resets. If the server has less than 6 GB of free memory, tell us before PR 1 and we will use Better Auth.

**Not used:** Redis, BullMQ, WebSocket, a CMS, a low-code tool, a separate accounting program, n8n, Coolify, Kubernetes, a message broker, an external ledger, any custody or chain service.

```
apps/web  apps/admin  apps/api
packages/ui  packages/contracts  packages/money  packages/i18n
infrastructure/  docs/
```

## 4. Modules

| Module | Owns | PR |
|---|---|---|
| identity, access | Sessions, roles, permissions, personal limits | 2, 3, 3b |
| configuration, audit | Drafts, versions, approvals, permanent record | 3 |
| treasury | Company accounts, suppliers, purchases, own transfers, costs, [matching and results](TREASURY-AND-PNL.md) | 3, 10b, 13b |
| ledger | Accounts, entries, reservations, balances, corrections | 4 |
| rates, pricing | Sources, checks, snapshots, price levels, customer prices | 5 |
| kyc, bank accounts, files | Cases, documents, videos, customer accounts | 6, 6b |
| requests | [Enquiries](OPERATIONS.md#1-enquiries-one-door-for-manual-prices-and-staff-created-requests), purchase, deposit, conversion, withdrawal, crypto. All states and commands | 7, 7b, 10, 11 |
| notify | Outbox, Telegram, [email, notices on the site](NOTIFICATIONS.md) | 8 |
| automation | State of every job, [Automation Center](OPERATIONS.md#3-automation-center) | 9 |
| reporting | Queries, exports, bank check, profit layer | 9, 13 |
| publishing | Channel posts | 12 |
| content | Website text, translations, branding | 14 |
| compliance | Screening, monitoring, retention | 16 |

Modules talk through their public functions, never through each other's tables. Only the ledger module writes money, and only the requests module asks it to.

## 5. Money

- Amounts are whole numbers in the smallest unit, stored as `NUMERIC(38,0)` and handled as `BigInt`. Rates are exact decimals.
- **Rial and toman are one currency**, stored in rial. One toman is ten rial. Toman is only a way to show and type it, and the unit is always written beside the number.
- Every journal sums to zero per currency. Only SQL posting functions can write the ledger.
- A wallet has two ledger accounts: **available** and **reserved**. Together they are the total we owe. Money on its way is a request state, not a balance.
- Two currencies meet through our **currency position** accounts, so an exchange balances in each currency by itself.
- What a customer owes us, after a bank recall for example, is a separate debt account. It is never a negative wallet.
- Mistakes are corrected with a new journal, with reason and evidence. History is never edited.
- Crypto never appears as a customer balance.
- Every completed exchange with a customer or supplier is also a **trade** with one or two legs. [Matching them](TREASURY-AND-PNL.md) gives the operational result.

**A customer buys 1,000.00 USD at 43.77 and pays 43,770.00 TRY by bank transfer**, free of commission. This is the net effect when staff confirm the money. The steps in between, refunds, recalls and payouts are in [LEDGER.md](LEDGER.md):

| Account | Debit | Credit |
|---|---|---|
| Company bank, TRY | 43,770.00 | |
| Currency position, TRY | | 43,770.00 |
| Currency position, USD | 1,000.00 | |
| Customer wallet, USD, available | | 1,000.00 |

**The same customer buys 500 USDT for 22,065.00 TRY from the wallet**, with a sample commission of 150.00 because the amount is below the threshold

| Step | Account | Debit | Credit |
|---|---|---|---|
| Submitted | Wallet TRY, available | 22,065.00 | |
| | Wallet TRY, reserved | | 22,065.00 |
| Delivered | Wallet TRY, reserved | 22,065.00 | |
| | Currency position, TRY | | 21,915.00 |
| | Commission income, TRY | | 150.00 |

If refused, the first journal is reversed in full. The coins we deliver come from "Coin stock", a ledger account of the **company**. It is not a customer wallet, and the platform holds no keys.

**Why the ledger is now in the first release.** Revision 2 postponed balances. The final requirements make the wallet the centre of every flow, so pretend balances would be thrown away and would hide the hardest problems. With custody removed, the ledger is small: about twenty kinds of entry. It keeps its own review and its own tests.

## 6. Requests

All flows, states, dangers and the rule for two channels at once are in [WORKFLOWS.md](WORKFLOWS.md). In the code they are one table of requests with a type, one list of allowed steps per type, and one function that runs a step:

1. Take all locks in the [one fixed order](LEDGER.md#8-database-transactions-and-locks), starting with the command ID and the customer.
2. Then check state, permission, personal limit, claim and approval rule.
3. Post to the ledger, if the step moves money.
4. Save the new state, the audit record and the outbox events.
5. Commit everything together, or nothing.

A new service later is a new type and a new list of steps, not a new engine.

## 7. Configuration, rates and Telegram

[ADMIN-CONFIGURATION.md](ADMIN-CONFIGURATION.md), [RATES-AND-TELEGRAM.md](RATES-AND-TELEGRAM.md) and [REPORTING.md](REPORTING.md). Events for Telegram are saved in the same transaction as the change that caused them.

## 8. Identity

- Two realms: customers and staff. The realm setup is a file in the repository without secrets.
- Staff must use a second factor: an authenticator app first, passkeys before real personal data. Customers may.
- Email verification, recovery and sending: [SECURITY.md](SECURITY.md#8-email-verification-and-recovery). Email leaves by SMTP, so the provider can be replaced.
- The API runs the sign-in flow. The browser gets only an HttpOnly session cookie.
- Keycloak says who someone is. Phoenix decides what they may do.

## 9. Environments

Development on any machine with Docker. Staging on the owner's server, behind access control, with synthetic data. Production is separate, with its own credentials, and nothing is deployed there before the gates.

**Backups:** encrypted, nightly at first, to a second server. A restore is tested in PR 9 and on a schedule after that. Continuous archiving (pgBackRest) starts before real money.

**One server is a single point of failure.** That is acceptable for staging. Decide on a standby before real money (D-15).

## 10. Extension points

Kept as interfaces, with only the first version built: rate source, KYC provider, file storage, message channel, payment confirmation (a person today, a bank feed later), delivery method.

## 11. What would change this design

| Trigger | Response |
|---|---|
| Server short of memory | Better Auth instead of Keycloak, before PR 1 |
| Rates needed faster than once a second | Add streaming |
| Real documents at volume | S3-compatible storage and malware scanning |
| Custody approved in future | New project phase with its own security review |
