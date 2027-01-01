# Roadmap

Dates, hours and costs are in [DELIVERY-PLAN.md](DELIVERY-PLAN.md).

## 1. Version 1

| Phase | Result | PRs | Real money? |
|---|---|---|---|
| 0 | Approved baseline | | |
| **1** | **First release.** Registration, KYC with video, bank accounts, wallets, rates, price levels, purchase and deposit to one or several accounts, manual quotes and requests by staff, roles and limits, notifications, Telegram alerts, Automation Center | 1 to 9, 3b, 6b, 7b | No, test money |
| 2 | Conversion, withdrawal, crypto purchase, treasury and suppliers, channel posts | 10 to 12, 10b | No |
| 3 | Reports, exports, positions and results, complete administration | 13, 13b, 14 | No |
| 4 | Feature-complete test system | 15 | No |
| 5 | Pilot readiness: compliance controls, outside tests, runbooks | 16, 17 | No |
| 6 | **Limited pilot**, few customers, low limits | After gates G2 to G4 | **Yes** |
| 7 | General launch in the first market | After gate G5 | Yes |
| L | Entity, licence, bank, counsel | **Start now** | |
| X | Iranian IP service, separate project | Gate GX only | |

```mermaid
flowchart LR
  P0[0 Baseline] --> P1[1 First release] --> P2[2 All services] --> P3[3 Reports, admin] --> P4[4 Complete test system] --> P5[5 Pilot readiness] --> P6[6 Pilot] --> P7[7 Launch]
  L[L Licence, bank, counsel] --> P5
  L --> P6
```

## 2. A phase is done when

Its acceptance points in the [plan](DELIVERY-PLAN.md#2-pull-requests) are met, its alerts and settings work, its screens work in three languages and both themes, both reviews are closed, and its documents match. The pilot is done after thirty days without an unexplained difference.

## 3. Future

Nothing here is built or paid for in v1. "Ready for it" says what v1 already does so that the addition stays small.

| Item | Ready for it | Waits for |
|---|---|---|
| Customer Telegram bot | Requests take commands from any channel, notices have a column for it | Demand |
| Approving inside Telegram | Same, with staff identity | [Conditions](RATES-AND-TELEGRAM.md#8-administrator-alerts) |
| Automated KYC | Provider interface | D-6, volume |
| Automatic bank settlement | Payment confirmation is one step with one interface | A bank that offers it |
| Automatic conversion below a limit | One switch in the approval rule | Trust in prices |
| Second approval | The rule exists and is off | Your decision, counsel, bank |
| Live chat | Support button | Volume |
| Advanced partner management | Price levels and special prices | Partners |
| Partner API | Separate address, own rates | Contracts, security review |
| Advanced reports | Clean ledger, read-only copy | Use |
| Customers selling crypto | New request type | Screening of incoming coins |
| Mobile apps | API | Demand. The site works on phones |
| Merchant services | Ledger accounts | Licence |
| Accounting profit inside the platform | Complete export, separate numbers | Accountant's policy (D-24) |
| Cash payments by customers | Cashbox accounts | D-28, licence |
| Certified liveness, face comparison | Video step is one part behind an interface | Volume, cost, D-6 |
| More languages and currencies | Settings | |
| Custody, customer chain wallets, automatic chain deposits and withdrawals | Delivery method is an interface. Nothing else | Separate approval, licence and security project |
| P2P, order book | Nothing prepared, on purpose | A different product |
