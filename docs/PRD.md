# Product requirements

Status: revised in the Phase 0 review, pending Product Owner approval.

Every requirement carries one of three labels:

- **[Confirmed]** The Product Owner has decided this. It appears in the [decision register](DECISIONS.md).
- **[Proposed D-n]** A recommendation from this review. It is not in force until the owner approves decision D-n.
- **[Open D-n]** The owner has not decided yet.

## 1. Product

PhoenixExchange is a centralized instant exchange. Customers trade against company inventory at a quoted price. **[Confirmed]**

| Topic | Requirement | Status |
|---|---|---|
| Market | International, subject to country eligibility | Confirmed |
| Languages | English, Persian (RTL), Turkish | Confirmed |
| Trading model | Instant exchange only. No P2P and no order book in v1 | Confirmed |
| Rates | Hybrid: automatic, with controlled manual override | Confirmed |
| Balances | Internal multi-asset balances plus blockchain wallet connectivity | Confirmed |
| Crypto infrastructure | Hybrid: provider plus own components | Confirmed |
| Fiat | Manual processing | Confirmed |
| Hosting | Cloud VPS or dedicated servers | Confirmed |
| Build approach | Production-oriented design, sandbox first, reuse before building | Confirmed |
| Iranian IP subscription | A product line, independent of the exchange | Confirmed as an idea. **[Proposed D-3]** move it out of v1 into a separate, legally gated track |
| Launch assets | Candidates: USD, EUR, TRY, USDT, BTC, ETH | Open D-13 |
| Base display currency | USD, EUR or TRY, chosen by the user | Proposed |

## 2. Customer journeys

### Account
- Register, verify email, sign in, recover the account, enable MFA.
- Complete identity verification. Country eligibility is checked at registration, at verification and before every money movement.
- See active sessions and end them.
- Close the account, or export personal data and statements. **[Proposed]** This was missing from the baseline.
- Resetting MFA or a password blocks withdrawals for a set period. **[Proposed]**

### Rates and exchange
- Anyone can see indicative rates, with the time of the last update.
- A signed-in, eligible customer requests an executable quote and sees the rate, fee, amount received and expiry.
- The customer confirms once and gets a receipt. An expired quote charges nothing.
- Exchange uses settled balances only. An incoming deposit never locks a rate. **[Proposed]**

### Wallets
- Each wallet shows total, available and held amounts, the reason for any hold, and history.
- Customers can move value to another verified customer (internal transfer), within limits.

### Fiat
- **Deposit:** the customer gets bank instructions and a unique reference. Staff match the bank receipt. The balance is credited only after verified settlement.
- **Withdrawal:** only to a bank account verified in the customer's own name. The amount is held, reviewed by two people, sent, then reconciled.
- Unmatched, partial, third-party and recalled deposits each have a defined handling path. **[Proposed]**

### Crypto
- **Deposit:** the page shows asset, network, address, QR code, minimum and required confirmations.
- **Withdrawal:** the customer chooses the network, sees the fee, and the destination is screened. A new destination has a waiting period. **[Proposed]**
- Deposits below the minimum, on the wrong network, or in an unsupported token have a published policy. **[Proposed]**
- **[Open D-14]** Whether "blockchain wallet connectivity" means custodial deposit addresses only, or also user-signed wallets. Recommendation: custodial addresses in v1, user-signed connection later.

### Service
- Notifications, price alerts and support requests.

## 3. Administration

- Users and KYC, risk restrictions, rates and spreads, inventory, transactions, deposits, withdrawals, reconciliation, fees, limits, support, audit log, roles and reports.
- No screen can edit a balance. Corrections are new, balanced ledger entries that need two people. **[Confirmed]**
- Sensitive financial actions need a maker and a different checker. **[Confirmed]** The operation therefore needs at least two authorised people at all times, and three to cover absence. **[Open D-12]**
- Transaction monitoring, sanctions and wallet screening, and Travel Rule data have an owner and a queue. **[Proposed]** These were absent from the baseline.

## 4. Telegram and automated rates

The full specification is in [RATES-AND-TELEGRAM.md](RATES-AND-TELEGRAM.md). All rows below are **[Confirmed]**.

| Requirement | Delivered in |
|---|---|
| Working administrator notifications for service health, startup, test and failure events | Phase 1 |
| Each later module adds its own administrator alerts | Every phase, as part of its acceptance criteria |
| Configurable event types, severity, recipients and test delivery | Phase 1, extended per phase |
| Automatic rates from administrator-selected authorized APIs, with pairs, priority, fallback and refresh interval | Phase 4A |
| Website and channel use the same validated snapshot | Phase 4A |
| Scheduled daily channel post of selected currencies, with preview, manual publish, pause and history | Phase 4A |
| Customer-specific Telegram notifications, opt-in | Future release |
| Telegram never authorises funds or privileged actions | Always |

## 5. Acceptance rules for every monetary action

1. Authorised by the server, not the client.
2. Idempotent. A repeated request has no second effect.
3. Recorded as a balanced journal, per asset.
4. Audited, with actor, time and reason.
5. Reconciled against the bank, custodian or chain where value left the system.
6. Blocked when rates are stale, inventory is short, or the customer is not eligible.

Real funds stay disabled until every gate in [COMPLIANCE.md](COMPLIANCE.md) is closed.

## 6. Deferred

P2P, order book, native mobile apps, merchant and trading APIs, referrals, scheduled transfers, automated banking, customer Telegram bot, user-signed wallets (if D-14 is approved).
