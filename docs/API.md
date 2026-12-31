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

Financial and request `POST` calls require an `Idempotency-Key`. The server stores the key with the caller, route and a hash of the body.

| Situation | Result |
|---|---|
| New key | Processed |
| Same key, same body | The original result |
| Same key, different body | 409 |
| Same key, first request still running | 409, retry later |

## 4. Customer endpoints

| Method and path | Purpose | Phase |
|---|---|---|
| `GET /rates` | Current snapshot: number, buy, sell, time, status | 1 |
| `GET /content/{key}` | Published website text | 1 |
| `GET /kyc`, `POST /kyc/submissions`, `POST /kyc/documents` | Status, requirements, upload | 1 |
| `POST /quotes` | Operation, pair and amount in. Rate, fee, total and expiry out | 1 |
| `POST /requests` | Accept a quote. Takes the quote ID and, for crypto, the address | 1 |
| `GET /requests`, `GET /requests/{id}` | History, status, receipt | 1 |
| `POST /requests/{id}/cancel` | Before payment is confirmed | 1 |
| `GET /balances`, `GET /statements` | After the ledger exists | 3 |
| `POST /deposits`, `POST /withdrawals` | Instructions, payout request | 4 |

The client never sends a rate, fee, total, user ID or balance. Refusal codes are in [RATES-AND-TELEGRAM.md](RATES-AND-TELEGRAM.md#5-quotes).

## 5. Admin endpoints

Under `/api/v1/admin`, served only to the admin address, with a permission for each action.

| Path | Purpose |
|---|---|
| `/config/{kind}/{key}/drafts` | Create, edit, check and preview a draft |
| `/config/revisions/{id}/submit`, `/approve`, `/return`, `/restore` | One set of endpoints for every setting |
| `/pauses` | Pause at once, or ask to resume |
| `/rates/health` | Sources, last values, differences |
| `/requests`, `/{id}/confirm-payment`, `/approve`, `/refuse`, `/claim`, `/record-sent`, `/mark-uncertain`, `/resolve`, `/complete` | Fulfilment |
| `/kyc/cases`, `/{id}/claim`, `/{id}/decision`, `/documents/{id}` | Review. Every document view is recorded |
| `/notifications/destinations`, `/test`, `/deliveries` | Alerts |
| `/channel/posts`, `/publish`, `/posts/{id}/resolve` | Channel, including unconfirmed posts |
| `/staff`, `/audit` | Roles, record |

There is no endpoint that sets a balance, edits a request's terms, accepts a web address for a source, returns a token, or takes a Telegram command.

## 6. Incoming webhooks

None in the first release. Telegram updates are read only while a chat is being verified. If a provider is added later: check the signature over the raw body, refuse old messages, store, answer, then process.

## 7. Before coding

Each issue defines its request and response schemas, error codes, permissions and state transitions first.
