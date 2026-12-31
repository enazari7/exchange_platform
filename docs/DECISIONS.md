# Decision register

Only the Product Owner can move an item to "Confirmed". Record the date and reason.

## 1. Confirmed by the owner

**Baseline:** Phoenix brand. International market. English, Persian and Turkish. Central trading. Both wallet models. Hybrid rates. Cloud hosting. Hybrid crypto infrastructure. Manual fiat. Production-oriented development. Claude implements, ChatGPT is PM and first reviewer, Codex is second reviewer.

**2026-12-31:**
- Basic administrator Telegram notifications in Phase 1. Every later module adds its own.
- Automatic rates from administrator-selected authorized APIs.
- Website and Telegram channel use the same validated indicative snapshots.
- Scheduled daily channel posts of selected currencies, configured in the admin panel.
- Customer Telegram notifications in a future release.
- Telegram is never an authority for financial transactions or privileged operations.
- V1 is a centralized instant exchange, with no P2P and no order book.
- Reuse established components where they improve time, cost, reliability and maintenance. No specific vendor, architecture, timeline or price is approved.
- Claude may revise Phase 0 documentation on the review branch, and must not override confirmed decisions silently.

**2026-12-31, after the Phase 0 review:**
- **D-3:** The Iranian IP service moves out of v1 into a separate, legally gated project. No work starts on it until gate GX in [COMPLIANCE.md](COMPLIANCE.md) opens. Reason: sanctions exposure and risk to banking, KYC and custody relationships. This replaces its earlier place in the v1 scope and Phase 7.

## 2. Decisions needed

"Changes a confirmed item" shows where a recommendation touches something the owner already decided.

### Before Phase 1

| ID | Question | Recommendation | Alternatives | Changes a confirmed item? |
|---|---|---|---|---|
| D-1 | Approve the revised architecture? | Yes. Own ledger in PostgreSQL, Keycloak, pg-boss instead of Redis and BullMQ, polling instead of WebSocket, separate admin app | Keep the first stack. Or an external ledger | No |
| D-2 | Which visual direction? | Concept A, with the review screen and receipt from Concept C | B or C alone | No |
| D-4 | Provide a sandbox Telegram bot and private test chat? | Yes, created by the owner | Phase 1 is proven with a fake server only | No |
| D-5 | What review turnaround can we rely on? | Two working days per pull request | Longer, with later dates | No |

### Before Phase 2 is finished

| ID | Question | Recommendation | Alternatives | Changes a confirmed item? |
|---|---|---|---|---|
| D-6 | Which legal entity and first market? | Engage counsel now. Choose one market first | Build only, with no launch date | No |
| D-7 | Adopt a written policy of no customers resident in Iran? | Yes, with proof of address | Counsel proposes another control | Narrows "international", which is already subject to eligibility |
| D-8 | When may Turkish be published? | Build it now, publish after counsel clears it | Seek a licence in Türkiye. Or drop Turkish | **Delays** a confirmed language in public |
| D-9 | Which KYC vendor? | Test Sumsub and Didit | Veriff | No |

### Before later phases

| ID | Needed by | Question | Recommendation |
|---|---|---|---|
| D-10 | Public launch of 4A | Rate vendors, currencies, whether to show IRR | Twelve Data and CoinGecko with written channel permission. Leave IRR out until counsel advises |
| D-11 | 4B | Fees, spread, quote time, limits, inventory size | Owner's commercial choice. Starting values are in ARCHITECTURE section 5 |
| D-12 | 5 | Banks, approval thresholds, who holds which duty | At least three authorised people |
| D-13 | 6 | Launch assets, networks, custody vendor | USD, EUR, USDT on one network and BTC first. Add TRY and ETH later. Test Dfns and Cobo |
| D-14 | 6 | What does "blockchain wallet connectivity" mean in v1? | Custodial deposit addresses and external withdrawals. User-signed wallets later. **Interprets** "both wallet models" |
| D-15 | 9 | Hosting provider, auditors, budget, domain | After D-6 |

Also open: retention periods (follows D-6), base display currency, and the optional tagline "From Ashes to Assets".

## 3. Superseded proposals

These were proposed defaults and never confirmed: Redis, BullMQ, WebSocket, admin inside the same web framework, available balance as posted minus holds, and a single Phase 4.
