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

| Method and path | Purpose | PR |
|---|---|---|
| `POST /registrations`, `/registrations/resend` | Start with an email. Always the same answer | 2 |
| `GET /rates` | Public level only, with the last update and whether it is too old. May be cached publicly | 5 |
| `GET /support-links` | Active links for a language. May be cached publicly | 8 |
| `GET /me/rates` | The signed-in customer's own rates. Never cached outside the browser | 5 |
| `GET /content/{key}` | Published website text | 9 |
| `GET /kyc`, `POST /kyc/submissions`, `POST /kyc/documents` | Status, requirements, upload | 6 |
| `GET, POST /bank-accounts` | Own accounts and their status | 6 |
| `GET /wallets`, `GET /wallets/{asset}/entries` | Available, reserved, total, history | 4 |
| `POST /quotes` | Type, currencies and amount in. Rate, commission, total and expiry out | 7 |
| `POST /requests` | Accept a quote. Takes the quote ID and, where needed, own bank account or crypto address | 7 |
| `GET /requests`, `GET /requests/{id}` | History, status, payment details, receipt | 7 |
| `POST /requests/{id}/receipts`, `/accept-price`, `/cancel` | Upload proof, accept a new price after a late payment, cancel | 7 |
| `GET /notifications` | Notices on the site | 8 |

One set of request endpoints serves all five services. The client never sends a rate, commission, total, price level, user ID or balance. Refusal codes are in [RATES-AND-TELEGRAM.md](RATES-AND-TELEGRAM.md#6-quotes).

## 5. Admin endpoints

Under `/api/v1/admin`, served only to the admin address, with a permission for each action. Lists follow one pattern for filters, sorting and pages, so the admin kit can use them all.

| Path | Purpose |
|---|---|
| `/config/{kind}/{key}/drafts`, `/config/revisions/{id}/submit`, `/approve`, `/return`, `/restore` | One set of endpoints for every setting |
| `/commissions/preview` | Rule used, reason and result around the threshold |
| `/validity/preview` | Rule used, reason and resulting times |
| `/pauses` | Pause at once, or ask to resume |
| `/rates/health`, `/rates/refresh`, `/prices/preview` | Sources. Refresh now. Price for a chosen customer, level and amount |
| `/customers`, `/{id}/price-level` | Customers and their price level |
| `/requests`, `/requests/{id}/commands` | Queue, and **one** endpoint for every step: review, send payment details, settle, extend deadline, resolve late payment, approve, reject, claim, record sent, uncertain, resolve, complete |
| `/requests/{id}/claim`, `/release`, `/assign`, `/take-over` | Who is working on it |
| `/kyc/cases`, `/bank-accounts`, `/documents/{id}` | Reviews. Every document view is recorded |
| `/ledger/corrections` | Post a correction with reason, evidence and a fresh sign-in |
| `/reports/{name}`, `/exports` | Reports and files |
| `/notifications/destinations`, `/test`, `/deliveries`, `/channel/posts` | Telegram |
| `/staff`, `/audit` | Roles, record |

Each command carries an ID, the state the person saw, and the channel. If the state has changed, nothing happens and the current state is returned.

There is no endpoint that sets a balance, edits a request's terms, accepts a web address for a source, or returns a token.

## 6. Incoming webhooks

None in v1. The alert bot reads updates only while a chat is being verified. Telegram approval, if added later, uses the same command endpoint with the staff member's linked identity. For any provider: check the signature over the raw body, refuse old messages, store, answer, then process.

## 7. Before coding

Each issue defines its request and response schemas, error codes, permissions and state transitions first.
