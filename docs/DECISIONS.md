# Decision register

Only the Product Owner can move an item to "Confirmed". Last updated 2026-12-31.

## 1. Confirmed by the owner

### Product
- Phoenix brand. International market, subject to country and legal eligibility. English, Persian (RTL) and Turkish.
- Centralized instant exchange. No P2P, order book or advanced trading in the initial release.
- Fulfilment is immediate or operator-assisted, depending on the operation.
- Internal fiat accounting, and balances as applicable. Fiat deposits and withdrawals are manual.
- **No crypto custody.** Crypto purchases are delivered by an operator to the customer's own external wallet. No customer crypto balances, deposit addresses, private keys, hot or cold wallets, custody provider, or automated chain processing. These wait until Phase 20 or later and need separate approval.
- **Manual KYC** first. Automated KYC is an optional later integration.
- Automatic and manual rates. The Phoenix rate is the reference price with configurable buy and sell adjustments. Website and Telegram channel use the same approved snapshot.
- Administrator Telegram alerts in the first working release, and new alerts with every later module. Customer Telegram notifications in a future release.
- Telegram never authorises financial or privileged actions.
- Routine configuration needs no code, database change or redeployment.
- **D-3:** The Iranian IP service is outside v1, in a separate legally gated project (gate GX).

### Delivery
- The first demonstrable release is the target for about ten calendar days after implementation is authorised. It is not a real-money launch.
- Use existing servers, self-hosting, open source and free APIs first. Target about $0 to $10 a month of new external spending during development. No purchase without the owner's approval.
- Group low-risk changes into fewer pull requests. Keep separate reviews for authentication, money, payments and fulfilment, critical security and production changes.
- Claude implements, ChatGPT is Product Manager and first reviewer, Codex is second reviewer. The owner authorises merges and production.

### Earlier questions this settles

| ID | Outcome |
|---|---|
| D-1 | Architecture **preferred in principle**. The exact dependency list is D-16 |
| D-2 | **Confirmed.** Concept A with C's approval and receipt patterns, recoloured, in dark and light |
| D-4 | **Confirmed.** The owner supplies a private sandbox bot when needed. Work does not wait for it |
| D-5 | **Changed.** Two working days is a planning assumption. Aim for same-day review |
| D-9 | **Changed.** No KYC vendor at first |
| D-13 | **Changed.** No custody vendor. Launch assets remain open, below |
| D-14 | **Settled.** External wallet address only |

## 2. Needed before implementation starts

| ID | Question | Recommendation | If you choose otherwise |
|---|---|---|---|
| D-16 | Approve this baseline and start the ten-day clock? | Yes, with the dependency list in [ARCHITECTURE.md](ARCHITECTURE.md#3-stack) | Name the part to change |
| D-17 | Exclude Iranian exchanges, price sites and identity providers until sanctions counsel gives a written opinion? | **Yes, including in development.** OFAC treats every Iranian exchange as blocked, named or not. [Evidence](RATE-SOURCES.md#2-iranian-exchanges) | We would need counsel's written opinion first. The adapters allow it later |
| D-18 | Which server hosts staging, and who reviews on which days? | One server with about 4 cores, 8 GB of memory and 80 GB of disk, plus a second small one for uptime checks and backups. Reviewers available daily | Day 10 moves by up to a day for each day a critical review waits |
| D-19 | Can customers also **sell** crypto to Phoenix in the first release? | **No.** Your scope defines purchases only. Selling means receiving coins at a company address, matching them and screening their source | Add it after Phase 7 as an operator-assisted flow |
| D-20 | Make this repository private? | **Yes, now.** It is public. It describes our security design, compliance exposure and vendor analysis | Move sensitive documents elsewhere. Copies made while it was public cannot be recalled |

D-19 reads "purchase and sale requests" in the directive as customers buying and selling **fiat** currencies, plus buying crypto.

## 3. Needed before real customers or money

| ID | Question | Recommendation |
|---|---|---|
| D-6 | Legal entity and first market | Start with counsel now. Removing custody does **not** remove licensing: exchanging crypto for money is itself usually a regulated service |
| D-7 | Written policy of no customers resident in Iran? | Yes, with proof of address, unless counsel sets another control |
| D-8 | When may Turkish be public? | Build it now, publish after counsel clears it |
| D-10 | Rate sources in public, and whether to show IRR | Start with Frankfurter and staff-entered crypto rates. Leave IRR out until counsel advises |
| D-11 | Margins, fees, limits, launch assets and how much currency to hold | Owner's commercial choice. The system ships with safe sandbox values |
| D-12 | Who holds which duty | At least three authorised people |
| D-15 | Production hosting, domain, scope of the independent security review | After D-6. Get quotes against a written scope |
| D-21 | How long is a price held while a bank transfer is on its way? | A payment window per pair, 30 minutes for crypto at first. After it, the customer accepts a new price or gets a refund |
| D-22 | Should customers store fiat balances with us at first commercial use? | **Start without.** Each request is paid for separately. Build the ledger anyway, and switch balances on when counsel confirms what holding customer money requires |

## 4. Withdrawn or superseded

Redis, BullMQ, WebSocket, admin inside the public web app, available balance as posted minus holds, custody vendors (Dfns, Cobo, Fireblocks), chain data vendors, Sumsub as a default, Twelve Data as a default, managed cloud hosting as a default, Kamal, the 64-pull-request backlog, and the $40,000 to $125,000 audit estimate.
