# Security requirements

A threat model per phase and an independent audit are required before real funds.

## 1. Main threats and controls

| Threat | Controls |
|---|---|
| Web tier taken over through a framework flaw | Web app holds no secrets, no database access and limited outbound network. The API authorises every request. Critical patches within 48 hours |
| Insider moves funds | Maker-checker, separation of duties, custody provider's own approval, limits, append-only audit copied off the system |
| Forged deposit webhook | Signature over the raw body, re-read from the provider, independent chain check, credit once |
| Customer account takeover | MFA, step-up for withdrawals, waiting period for new destinations, withdrawal block after a security reset, notifications |
| Staff account takeover | Passkeys only, separate realm, access proxy, short sessions |
| Double spend or race | Database-enforced ledger rules, idempotency, concurrency tests |
| Price manipulation or stale price | Cross-check source, deviation limits, maximum age, quote exposure limits |
| Uncertain external result | `unknown` state, no automatic retry, reconciliation |
| Address swapped before sending | Destination stored, screened and shown to the approver. Provider allowlist |
| Supply-chain compromise | Locked dependencies, update delay, scanning, images pinned by digest |
| Data theft | Data minimised, KYC images at the provider, encryption, redacted logs and telemetry |

## 2. Identity and access

- Keycloak keeps credentials, with Argon2id password hashing (verify the setting in Phase 2). Its admin console and API are not public. Unused features are off.
- Someone owns Keycloak patching, with a target in days. Its December 2026 releases fixed account-takeover and step-up bypass flaws.
- Staff use passkeys. Customers may use passkeys or an authenticator app. SMS is not offered as a second factor.
- Server-side permission and ownership checks. Deny by default.
- Sessions rotate at sign-in and step-up, and can be revoked at once.
- Break-glass access is sealed, alarmed and reviewed.

## 3. Separation of duties

| Action | Maker | Checker |
|---|---|---|
| Credit a fiat deposit | Operations | Finance |
| Approve a withdrawal | Operations | Finance, plus custody policy approver for crypto |
| Ledger correction | Finance | Second finance officer or owner |
| Rate override, spread or limit change | Treasury | Finance or owner |
| Staff role change | Administrator | Owner |

One person never holds both sides. If only one person is available, the action waits.

## 4. Keys and secrets

- No private key in any Phoenix system. Signing happens at the custody provider.
- Secrets come from a secret store, differ per environment, and are rotated. None in git, images, logs or chat.
- The web app gets no secret at all.

## 5. Telegram

- Notification only. Bots accept no commands in v1.
- Separate bots and tokens per audience and environment. Channel bot may only post.
- Verified destinations. No personal, bank, key or document data. Links carry no session.
- Rate and Telegram workers can reach only listed hosts. No screen accepts a URL.

## 6. Emergency controls

Pause per asset, per pair, per direction and for all withdrawals. **Any one** authorised person can pause. Resuming needs two.

## 7. Operations

- Dependency, secret and static analysis scans in CI.
- Central logs and alerts, with an uptime check hosted elsewhere.
- Encrypted backups, one copy with a different provider. Restore drill before launch, then quarterly.
- Runbooks: suspected theft, ledger mismatch, provider outage, database loss, data breach, leaked bot token.

## 8. Before real funds

External penetration test of web, API and admin. Independent review of custody and withdrawals. Independent review of the ledger by an accountant and an engineer. All critical and high findings fixed and retested. AI review does not replace these.
