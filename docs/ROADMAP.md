# Roadmap

Estimates, the ten-day plan and costs are in [DELIVERY-PLAN.md](DELIVERY-PLAN.md).

## 1. Phases

| Phase | Result | Depends on | Real money? |
|---|---|---|---|
| 0 | Approved baseline | | |
| **1** | **First release, about ten days.** Site, sign-in, admin, rates, Telegram, KYC, simulated requests | D-16 to D-18 | No |
| 2 | Fixes from the demonstration, new estimate | 1 | No |
| 3 | Ledger, holds, balances, integrity checks | 2 | No |
| 4 | Manual fiat deposits and withdrawals, reconciliation | 3 | No |
| 5 | Immediate fiat exchange, crypto purchase paid from balance | 3, 4 | No |
| 6 | Complete no-code administration | 1, beside 4 and 5 | No |
| 7 | Screening, monitoring, retention, reports, support | 4, D-6 | No |
| 8 | Independent review, recovery drill, runbooks | 5, 6, 7 | No |
| 9 | **Limited pilot**, few customers, low limits | 8, gates G2 to G4 | **Yes** |
| 10 | General launch in the first market | 9, G5 | Yes |
| 11 | Customer Telegram notifications | 10 | |
| 12 | Automated KYC, if volume justifies it | D-6 | |
| 13 | Selling crypto to Phoenix, operator-assisted | 7, D-19 | |
| 14 | Further countries, currencies, statements and alerts for customers | 10 | |
| 15 to 19 | Free for priorities learned in operation | | |
| 20 or later | Custody, balances in crypto, automated chain deposits and withdrawals | Separate approval and security review | |
| L | Entity, licence, bank, counsel | **Start now** | |
| X | Iranian IP service, separate project | Gate GX only | |

## 2. Order

```mermaid
flowchart LR
  P1[1 First release] --> P2[2 Evidence]
  P2 --> P3[3 Ledger]
  P3 --> P4[4 Fiat]
  P4 --> P5[5 Exchange]
  P2 --> P6[6 Admin]
  P4 --> P7[7 Compliance]
  P5 --> P8[8 Review]
  P6 --> P8
  P7 --> P8
  P8 --> P9[9 Pilot]
  L[L Legal and bank] --> P7
  L --> P9
```

## 3. Old and new phase numbers

| Earlier plan | Now |
|---|---|
| 1 Foundation, 2 Identity and KYC, 4A Rates and channel | Merged into 1, at first-release depth |
| 3 Ledger | 3 |
| 4B Exchange | 1 as a simulation, 5 on the ledger |
| 5 Fiat | 4 |
| 6 Crypto custody | Removed. 20 or later |
| 7 Iranian IP | X, outside this project |
| 8 Operations and screening | 6 and 7 |
| 9 Hardening and launch | 8, 9, 10 |

## 4. A phase is done when

Its acceptance tests pass, its administrator alerts work, its screens work in three languages and both themes, its settings are in the admin, its threats are reviewed, its reviews are closed and its documents match.

| Phase | Accepted when |
|---|---|
| 1 | The demonstration script in the delivery plan runs on staging. No must-have is missing. Nothing suggests real money |
| 3 | All ledger rules in [TESTING.md](TESTING.md) hold under random and parallel load |
| 4 | A simulated month of bank lines reconciles with every difference explained |
| 5 | Every purchase and exchange matches the ledger exactly |
| 6 | A non-technical person completes ten routine changes without help |
| 7 | No customer can pass without a recorded screening result |
| 8 | No open critical or high finding. A full restore was timed |
| 9 | Thirty days without an unexplained difference |
