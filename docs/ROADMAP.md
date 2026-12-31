# Delivery roadmap

Status: revised proposal, pending decision D-1. D-3 is confirmed. Issues, estimates and costs are in [DELIVERY-PLAN.md](DELIVERY-PLAN.md).

## 1. Phases

| Phase | Result | Depends on |
|---|---|---|
| 0 | Approved baseline | |
| 1 | Foundation, design system, three locales, app shells, **working administrator Telegram alerts** | 0 |
| 2 | Identity, MFA, permissions, audit, eligibility, KYC | 1 |
| 3 | Ledger, holds, approvals engine, transfers, reconciliation | 1 |
| 4A | Rate engine, live website rates, **scheduled channel posts** | 1 |
| 4B | Treasury, quotes, instant exchange | 2, 3, 4A |
| 5 | Manual fiat deposits and withdrawals | 2, 3 |
| 6 | Crypto custody, deposits and withdrawals | 2, 3, custody sandbox |
| 8 | Support, screening and monitoring, reports, operations | 5, 6 |
| 9 | Hardening, audits, recovery drills, controlled launch | All, plus gates G3 and G4 |
| L | Entity, licence, banking and vendor contracts | **Starts now, runs in parallel** |
| X | Iranian IP service. Formerly Phase 7. Separate project, outside v1 (D-3) | Gate GX only |

Phase numbers are kept so that earlier references still work. There is no Phase 7.

## 2. Order of work

```mermaid
flowchart LR
  P1[1 Foundation<br/>and Telegram alerts] --> P4A[4A Rates<br/>and channel]
  P1 --> P3[3 Ledger<br/>and approvals]
  P4A --> P2[2 Identity<br/>and KYC]
  P2 --> P5[5 Fiat]
  P3 --> P4B[4B Exchange]
  P2 --> P4B
  P4A --> P4B
  P3 --> P5
  P4B --> P6[6 Crypto]
  P5 --> P8[8 Operations]
  P6 --> P8
  P8 --> P9[9 Audits<br/>and launch]
  L[L Legal, banking, vendors] --> P9
```

Two lanes run after Phase 1, because review capacity, not coding, sets the pace. The arrows 4A to 2 and 4B to 6 are lane order, not technical dependencies.

## 3. What changed

| Change | Reason |
|---|---|
| Phase 4 split into 4A and 4B | Rates and channel posts need no ledger or accounts. They can ship right after Phase 1 |
| Phases 2 and 3 run in parallel | The ledger needs only a customer ID |
| Approvals engine moved into Phase 3 | Every later phase uses maker-checker. Building it once avoids several versions |
| Reconciliation starts in Phase 3 | Added last, it would find old mistakes too late |
| Screening and monitoring made explicit | They were missing from the plan |
| Legal track added | It is the longest item and decides vendors |
| IP service separated | See [COMPLIANCE.md](COMPLIANCE.md) |

## 4. Rules for every phase

A phase is complete when its acceptance criteria pass, its administrator alerts are integrated, its screens work in three languages including RTL, its threat model is updated, and the reviews in [REVIEW.md](REVIEW.md) are closed.

**Phase 1 acceptance:** a fresh clone runs from the documented steps. Lint, types, build and tests pass. Migrations run from empty. All three locales and RTL are tested. Alerts pass against a fake server in CI, and reach a real private test chat if the owner supplies a bot. No real financial integration, no screen that pretends money moved, no secrets in the repository.

## 5. After v1

Customer Telegram notifications, automated banking, user-signed wallets, merchant and trading API, referrals, scheduled transfers, native apps, then P2P and order book as separate decisions.
