# API conventions

## 1. General

- Base path `/api/v1`. JSON. Described in OpenAPI, from which clients are generated.
- Amounts are **decimal strings** with an asset code. Never JSON numbers.
- Times are UTC in ISO 8601. The client formats dates, including the Persian calendar.
- Lists use cursor pagination.
- Every response carries a correlation ID.
- Errors have a stable `code`. The client translates it. The server never returns a translated sentence.

```json
{ "error": { "code": "QUOTE_EXPIRED", "correlationId": "…", "details": {} } }
```

## 2. Authentication and authorisation

- Opaque session cookie: HttpOnly, Secure, SameSite. State-changing requests need a CSRF token.
- The server checks permission **and** ownership on every resource. A resource that belongs to someone else returns 404.
- Some actions return `STEP_UP_REQUIRED`. The client re-authenticates and tries again.
- Customer and staff sessions are separate and are not accepted by each other's endpoints.

## 3. Idempotency

Financial `POST` requests require an `Idempotency-Key`. The server stores the key with the caller, route and a hash of the body.

| Situation | Result |
|---|---|
| New key | Processed |
| Same key, same body | The original result |
| Same key, different body | 409 |
| Same key, first request still running | 409, retry later |

## 4. Customer endpoints

| Method and path | Purpose |
|---|---|
| `GET /rates` | Current indicative snapshot: version, observation time, status |
| `GET /wallets`, `GET /wallets/{asset}` | Total, available, held |
| `GET /activity` | History |
| `POST /quotes` | Pair, side and amount in. Quote with rate, fee, amount received and expiry out |
| `POST /quotes/{id}/execute` | Idempotent. Takes only the quote ID |
| `POST /transfers` | Internal transfer |
| `POST /fiat/deposits` | Instructions and reference |
| `POST /withdrawals`, `POST /withdrawals/{id}/cancel` | Request, or cancel before approval |
| `POST /destinations` | Add a bank account or crypto address. Starts verification |
| `GET /crypto/deposit-address` | By asset and network |
| `GET /statements`, `POST /support/cases` | Statements, support |

The client never sends a rate, fee, user ID or balance.

## 5. Admin endpoints

Under `/api/v1/admin`, served only to the admin origin, with a separate permission for each action.

| Path | Purpose |
|---|---|
| `/approvals`, `/approvals/{id}/decisions` | Every maker-checker action uses this one mechanism |
| `/kyc-cases`, `/customers/{id}/restrictions` | Review and restriction |
| `/fiat/bank-lines`, `/fiat/deposits/{id}/match` | Record and match |
| `/reconciliation/runs`, `/reconciliation/items/{id}` | Differences |
| `/treasury/coverage`, `/treasury/pause` | Coverage. Pause per asset or service |
| `/rates/sources`, `/rates/pairs`, `/rates/overrides` | Rate configuration |
| `/channel/schedules`, `/channel/preview`, `/channel/publish`, `/channel/posts` | Channel publication |
| `/notifications/destinations`, `/rules`, `/test`, `/deliveries` | Administrator alerts |

There is no endpoint that sets a balance, accepts a URL for a rate source, returns a bot token, or accepts an incoming Telegram command.

## 6. Provider webhooks

Under `/webhooks/{provider}`: verify the signature over the raw body, reject old timestamps, store the event, answer quickly, process later. A webhook never changes a balance directly.

## 7. Before coding

Each issue defines its request and response schemas, error codes, permissions and state transitions first.
