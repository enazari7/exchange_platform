# Product requirements
## Confirmed scope
PhoenixExchange; international target subject to country eligibility; English, Persian, Turkish. Centralized instant exchange against company inventory, no P2P/order book in v1. Hybrid automatic/manual rates. Internal custodial multi-asset balances plus blockchain wallet connectivity; exact self-custody model unresolved. Hybrid crypto infrastructure (provider plus own components); manual fiat processing; cloud VPS/dedicated hosting; production-oriented design, sandbox first.
## User journeys
Register, verify email, sign in, recover account, MFA, KYC and eligibility; view indicative rates publicly; authenticated eligible users request executable quote, see rate/fee/net amount/expiry, confirm once, receive receipt. Wallets show total/available/held amounts and history. Fiat deposit instructions and reference, verified settlement; withdrawal to verified bank account with hold, review, execution and reconciliation. Crypto deposit network/address/QR/minimum/confirmations; external withdrawal with network, fee and destination checks. Internal transfers, notifications, price alerts, support tickets. Iranian IP subscription: plans, activation, renewal, capacity and support, independent service subject to legal approval.
## Admin
Users/KYC, risk restrictions, rates/spreads/overrides, inventory, transactions, deposits/withdrawals, reconciliation, fees/limits, IP subscriptions, support, audit, roles and reports. No direct balance editing. Dual approval for sensitive financial actions.
## Acceptance
Every monetary action authorized, auditable, idempotent and reconciled; stale rates and insufficient liquidity block execution; all languages supported; responsive and accessible. Real funds disabled until legal/security/operations gates.
## Deferred
P2P, matching engine/order book, mobile native apps, merchant/trading API, referrals and scheduled transfers. Candidate assets USD EUR TRY USDT BTC ETH; not approved launch assets.

## Telegram and automation (owner requirements, 2026-12-31)
Phase 1 must include basic working administrator Telegram notifications in the sandbox, not merely a placeholder. Initially notify authorized private administrator destinations about service health, startup/test events and operational failures. As modules arrive, add new KYC review, deposit/withdrawal review, risk, reconciliation, liquidity and stale-rate alerts. Provide configurable event types, severity, recipients and test delivery; avoid sensitive payloads. Telegram is notification-only, never an authorization or financial execution channel.
Phase 4: administrators select authorized rate API providers, supported currencies/pairs, source priority/fallback, refresh intervals and channel posting schedule/time zone. Publish selected prices daily (optionally more frequently) to the configured Telegram channel using the same validated, versioned indicative-rate snapshot as the website; show timestamp, currency/pair, and distinguish indicative rates from executable quotes. Provide preview, manual publish, pause, failure visibility and history. Never invent or mislabel stale prices.
Future: opt-in customer bot notifications (deposit/withdrawal/exchange status, price alerts, IP expiry and support). Secure account linking, language and event preferences, unlink/revoke; no money movement via bot by default.

