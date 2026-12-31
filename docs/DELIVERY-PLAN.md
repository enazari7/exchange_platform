# Delivery plan

Estimates are independent of the earlier 3 to 5 month figure. They are planning ranges, not promises.

## 1. Summary

| Milestone | Optimistic | Likely | Conservative | Suggested commitment |
|---|---|---|---|---|
| M1 Visual demo and working Telegram alerts | 1.5 weeks | 2.5 | 5 | **3** |
| M2 Live rates and channel posts, private staging | 2.5 | 4.5 | 9 | **6** |
| M3 Sandbox MVP: register, verify, exchange test funds | 5 | 9.5 | 18.5 | **12** |
| M4 Feature-complete staging | 7 | 14 | 28 | **18** |
| M5 Audited and ready for production | 12 | 22 | 42 | **27** |
| M6 Real money | | **Set by licensing, roughly 6 to 18 months from choosing the entity** | | |

Weeks run from approval of Phase 1. The commitment column adds about 25% to the likely case.

**Two things decide these dates, and neither is coding speed:**

1. **Review turnaround.** The plan has 64 pull requests, 35 of them on the critical path. Each passes PM review, fixes, Codex review and owner approval. The likely case assumes two working days for each. **One extra day per request adds about seven weeks to M4.**
2. **Licensing.** It probably finishes after the software.

## 2. How the estimate works

Two views, because the brief asks for person-days and the working agreement names an AI implementer.

**Person-days** measure size, as if experienced engineers did the work. They include tests, documentation, review fixes and integration.

**Calendar weeks** follow the real process: Claude implements, two reviews, owner approval, two lanes in parallel after Phase 1. Implementation itself takes roughly 40 to 60 hours of active agent time across all 64 requests, assuming about 150,000 generated tokens for each plus test runs. It is not the bottleneck.

| Case | Turnaround per pull request |
|---|---|
| Optimistic | 1 working day |
| Likely | 2 working days |
| Conservative | 4 working days |

If human engineers built it instead, a team of three (about two effective person-days per working day) would need about 20 weeks for M4 in the likely case.

## 3. Estimate by phase

| Phase | Pull requests | Person-days: optimistic | Likely | Conservative | Likely finish, week |
|---|---|---|---|---|---|
| 1 Foundation and Telegram alerts | 6 | 12 | 18 | 28 | 2.4 |
| 4A Rates and channel | 5 | 10 | 15 | 24 | 4.4 |
| 3 Ledger and approvals | 8 | 20 | 30 | 48 | 5.6 |
| 2 Identity and KYC | 8 | 18 | 28 | 42 | 7.6 |
| 4B Treasury and exchange | 7 | 15 | 24 | 36 | 9.2 |
| 5 Manual fiat | 6 | 12 | 20 | 32 | 10.0 |
| 6 Crypto | 10 | 22 | 35 | 58 | 13.2 |
| 8 Operations and screening | 8 | 18 | 28 | 44 | 14.0 |
| 9 Hardening and launch | 6 | 18 | 30 | 50 | 22 |
| **Total** | **64** | **145** | **228** | **362** | |

Phase 9 takes 5, 8 or 14 weeks, mostly waiting for external testers, fixes and retests. Add 20% contingency to the likely person-days: about 274.

If approved later, the separate IP service adds about 8, 15 or 25 person-days, plus its legal work.

**Critical path:** 1, 4A, 2, 4B, 6, 8, 9.

## 4. Safe parallel work

| At the same time | Why it is safe |
|---|---|
| 3 with 4A and 2 | The ledger knows only an opaque customer ID |
| 5 with 4B | Both use finished ledger functions and separate tables |
| Legal track with everything | No code dependency |
| Custody, KYC and rate vendor evaluation with Phase 1 | Needs only sandbox accounts |

**Not safe to parallelise:** two changes to ledger functions, two open migrations on the same tables, or deposits and withdrawals before the reconciliation framework exists.

## 5. External waiting

| Item | Typical wait | Blocks |
|---|---|---|
| Entity and licence | 6 to 18 months (S) | G4 |
| Bank account for a crypto business | Unknown. Often the hardest step | G4 |
| Custody contract and checks | Plan 4 to 8 weeks (assumption) | Phase 6 production |
| KYC contract | Plan 2 to 4 weeks (assumption) | G3 |
| Written permission to publish rates | Plan 2 to 4 weeks (assumption) | G2 |
| Penetration test, fixes, retest | Plan 4 to 8 weeks (assumption) | G4 |
| Ledger and custody review | Plan 3 to 6 weeks (assumption) | G4 |

## 6. Initial backlog

Every issue also needs tests, documentation, translated text and its administrator alerts. "Needs" lists dependencies.

### Phase 1

| ID | Issue | Accepted when | Needs |
|---|---|---|---|
| 1.1 | Repository, pinned tools, CI | Fresh clone builds. CI runs every check. Versions confirmed compatible | D-1 |
| 1.2 | PostgreSQL, migrations, API skeleton, health, logs | Migrations run from empty. Unhealthy database is reported | 1.1 |
| 1.3 | Design system and three locales | Components pass contrast and keyboard checks in all three languages | 1.1, D-2 |
| 1.4 | Public, customer and admin shells | Screens match the chosen concept at 390 and 1440 px. Sample data is labelled. Admin is a separate app | 1.3 |
| 1.5 | Outbox, worker and Telegram adapter | Health, startup, failure and test events arrive. 429, timeout and duplicates handled. Critical events also emailed | 1.2 |
| 1.6 | Admin notification settings, sandbox deployment | Destination verified, events chosen, test sent, delivery status visible. Staging has access control | 1.4, 1.5, D-4 |

Until Phase 2, the admin settings run only behind the staging access proxy.

### Phase 4A

| ID | Issue | Accepted when | Needs |
|---|---|---|---|
| 4A.1 | Source adapters and mocks | Two providers and one check source. Timeouts and bad data handled | 1.5 |
| 4A.2 | Validation and snapshots | Stale and outlying prices rejected. Snapshots cannot be changed | 4A.1 |
| 4A.3 | Admin rate configuration | Source, pair, priority, refresh and licensed surface are configurable. Unlicensed use is blocked | 4A.2 |
| 4A.4 | Website rates and converter | Update time shown. Stale state shown. Same version as the API | 4A.2 |
| 4A.5 | Scheduled channel posts | Same snapshot as the website. Time zone, preview, pause, history. Timeout never double-posts | 4A.3 |

### Phase 3

| ID | Issue | Accepted when | Needs |
|---|---|---|---|
| 3.1 | Money type, assets | No floating point. 18 decimals and amounts above 64 bits pass | 1.2 |
| 3.2 | Ledger tables and posting functions | Unbalanced journal impossible. Application role cannot write directly | 3.1 |
| 3.3 | Property and concurrency tests | All rules in TESTING section 2 hold | 3.2 |
| 3.4 | Holds | Reserve, settle, release, exactly once | 3.2 |
| 3.5 | Idempotency framework | Every row in API section 3 proven | 3.2 |
| 3.6 | Approvals engine | Maker cannot approve. Edit cancels approval | 1.2 |
| 3.7 | Internal transfer, wallet views | Limits and eligibility checked. Balances correct | 3.4, 3.5 |
| 3.8 | Reconciliation framework, integrity checks | Seeded differences found and alerted | 3.2 |

### Phase 2

| ID | Issue | Accepted when | Needs |
|---|---|---|---|
| 2.1 | Keycloak deployment, realms, themes | Reproducible setup. Three languages, RTL. Console not public | 1.6 |
| 2.2 | Sign-in through the API | No token reaches the browser. Revocation is immediate | 2.1 |
| 2.3 | Registration, verification, recovery | Messages do not reveal whether an account exists | 2.2 |
| 2.4 | MFA, step-up, staff passkeys | Sensitive action without step-up fails | 2.2 |
| 2.5 | Permissions, audit log | Negative tests for every role | 2.2, 3.6 |
| 2.6 | Eligibility | Unlisted country denied | 2.5, D-7 |
| 2.7 | KYC adapter, sandbox | Every result state handled. A missing result never passes | 2.6, D-9 |
| 2.8 | KYC review queue, restrictions | Restricted customer cannot move money | 2.7 |

### Later phases

| Phase | Issues |
|---|---|
| 4B (7) | Treasury accounts and coverage; spread and fee policy; quote; atomic execution; exposure limits and moved-rate check; exchange screens and receipt; pause controls and hedge records |
| 5 (6) | Bank accounts and lines; deposit instructions; matching and dual approval; exceptions and recalls; withdrawal with dual approval; bank reconciliation |
| 6 (10) | Custody adapter and mock; address allocation; deposit intake; independent chain check; confirmations and reorganisation; destination book and screening; withdrawal and provider policy; unknown state; sweeping and hot limits; custody reconciliation |
| 8 (8) | Support; transaction monitoring; screening queue; Travel Rule data; statements; reports; price alerts and preferences; staff and settings |
| 9 (6) | Load and failure tests; penetration fixes; ledger review fixes; restore and failover drills; runbooks; limited pilot |

## 7. Costs

### Monthly running cost after launch

Assumes 300 new customers verified a month, low volume, three staff. Euro amounts converted at an assumed 1.15 dollars.

| Item | Lean | Middle | Managed, top tier |
|---|---|---|---|
| Hosting, database, backup, monitoring | $355 | $355 | $675 |
| Fiat rates | $149 | $149 | $1,099 |
| Crypto rates | $35 | $35 | $500 |
| KYC | $219 | $555 | $555 |
| Wallet screening | $750 | $750 | $4,167 |
| Custody | $299 | $667 | $3,000 |
| Chain data | $49 | $49 | $49 |
| **Total** | **about $1,850** | **about $2,550** | **about $10,050** |

Lean is Didit and Cobo. Middle is Sumsub and Dfns. Top tier is the Twelve Data Enterprise plan, Pyth, a top screening vendor and Fireblocks. The hosting figure for the top tier includes our assumption of about $150 for storage and traffic.

**During the build:** about $50 to $100 a month. Rate licences add $184 when real rates are first shown publicly.

### One-time cost before real money

| Item | Range | Basis |
|---|---|---|
| Web, API and admin penetration test with retest | $20,000 to $45,000 | [Published ranges](https://www.blazeinfosec.com/post/how-much-does-penetration-testing-cost) |
| Custody and withdrawal review | $10,000 to $50,000 | [Wide published range](https://cisomarketplace.services/services/crypto-exchange-security) |
| Independent ledger review | $10,000 to $30,000 | Our assumption. No published price found |
| **Total** | **$40,000 to $125,000** | |

### Not included, and probably larger

- **Inventory.** The company must hold the assets it sells. This is working capital, not a fee.
- **Licence, capital and legal advice.** Examples: MiCA own funds of [€125,000](https://regulatorycounsel.co.uk/licences/eu-mica-casp) (S). Dubai charges [AED 100,000 to apply and AED 200,000 a year](https://rulebooks.vara.ae/rulebook/schedule-2-supervision-and-authorisation-fees) for each activity. Türkiye TRY 250 million (S).
- Staff, including an AML officer, insurance, statutory audit, taxes, hedging fees and AI tool subscriptions.

## 8. What can wait, and what cannot

**Can wait without weakening safety:** price alerts, reports beyond statements, Chatwoot (email first), ETH and extra networks, hedging automation, SOC 2 or ISO 27001 unless a partner asks, a light theme.

**Cannot wait:** ledger tests, dual approval, reconciliation, screening, staff passkeys, the `unknown` state, pause controls, restore drill, independent audits.

**Best way to launch sooner:** launch with **fewer assets**. Fiat pairs and one crypto network cut Phase 6 and its audit more than any change of tools.

## 9. Main risks

| Risk | Effect | Response |
|---|---|---|
| No bank accepts the business | No launch | Start now. Test the model with banks before Phase 5 |
| Licence slower than software | Idle product | Do not hire or contract for launch until the date is known |
| Slow reviews | About seven weeks per extra day | Agree turnaround. Review in fixed slots. Keep requests small |
| Vendor refuses the business | Rework | Adapters, and two candidates each |
| Ledger defect | Loss | Tests, external review, limited pilot, daily reconciliation |
| Currency movement on inventory | Loss | Exposure limits, hedging, small inventory |
| One person holds two duties | Fraud or delay | Three authorised people before Phase 5 goes live |
