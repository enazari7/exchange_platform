# Phase 0, revision 2

> **Superseded.** Kept as a record. The final requirements of 2026-12-31 changed wallets, price levels, phases and estimates. Read [revision 3](PHASE-0-REVISION-3.md). Phase numbers and links below refer to commit `eccea98`.

| | |
|---|---|
| Author | Claude Code |
| Date | 2026-12-31 |
| Based on commit | `0eab756f1951bc962564c50d93b532cb3ef4494c` |
| Input | Product Owner's consolidated directive of 2026-12-31 |
| Pull request | [enazari7/exchange_platform#1](https://github.com/enazari7/exchange_platform/pull/1) |

## 1. Verdict

**The baseline is ready for the first review.** Phase 1 can start when D-16, D-17 and D-18 are answered. It uses no real money, no real identity data and no public access.

- **Ten days is realistic for a demonstrable release**, if critical reviews happen the same day. Everything on the suggested list at full depth is more likely on day 12.
- **The cost target is met:** $0 to $2 a month in development.
- **Removing custody is the best change in the directive.** It removes the most dangerous part of the system and the largest phase. It does not remove licensing.

## 2. Where the evidence disagrees with the directive

| Topic | Asked | Found | Recommendation |
|---|---|---|---|
| Iranian exchanges as rate sources | Prefer free APIs, including Nobitex, Wallex, Bitpin and Ramzinex | All four are named by OFAC, and OFAC treats every other Iranian exchange as blocked too | Use none until counsel advises (D-17) |
| Free crypto prices | Use free APIs for the Phoenix rate | CoinMarketCap's free terms forbid use for pricing a financial product without consent, and cover one site or channel | Staff-entered rate in public. Ask for consent |
| Free fiat prices | Automatic updates | Frankfurter is lawful and free, but publishes once or a few times a day | Automatic for information. Staff confirm daily for quotes |
| Iranian identity providers | Compare affordable ones | About $0.004 to $0.12 a check. Finnotech and Shahin lead to sanctioned owners. Others require an Iranian company or are unclear | None now. Manual first, Didit later |
| Balances on Day 10 | Simulated fiat where practical | A rushed ledger is the worst thing to rush | Simulate payments, show no balances |
| Suggested colours | White text is usual on orange | It fails contrast | Dark text on orange |

## 3. First review concerns

There were no written comments on the pull request when this was prepared. These are the concerns listed in section 17 of the directive.

| Concern | Resolution | Where |
|---|---|---|
| Rate settings and publication come before permissions and approval exist | Order changed. Sign-in and roles on Day 3, approvals on Day 4, rates from Day 5, channel on Day 7. No way to approve your own change, even in the sandbox | [Plan](../DELIVERY-PLAN.md), [Configuration](../ADMIN-CONFIGURATION.md#2-who-can-change-what) |
| Quote validity and refusal unclear | Contents, server clock, default time, codes before and after acceptance, effect on money, payment window | [Quotes](../RATES-AND-TELEGRAM.md) |
| Telegram results can be ambiguous, posts can repeat | Table for every result. The channel never repeats by itself. A person resolves it. Crash during sending is covered | [Delivery](../RATES-AND-TELEGRAM.md) |
| Effort estimates too optimistic | Rework shown as 20%. Three cases. Dependence on reviews stated. New estimate from evidence in Phase 2 | [Plan](../DELIVERY-PLAN.md) |
| Too many pull requests | 64 became 32, of which 11 are in the first release. Critical areas stay separate | [Review](../DELIVERY-PLAN.md) |
| Unverified platform and audit costs | Paid platforms removed as defaults. Audit figure withdrawn until there is a scope and quotes | [Costs](../DELIVERY-PLAN.md) |

## 4. What is confirmed, recommended and open

- **Confirmed by the owner:** product scope, no custody, manual KYC, themes and concept, low-cost and self-hosted approach, Telegram requirements, roles of the team.
- **Recommended by the architect:** exact dependencies, single configuration mechanism, one admin instead of a CMS, daily confirmation for quotes, no ledger before Phase 3, estimates.
- **Open for the owner:** D-16 to D-20 before the start. D-6 to D-8, D-10 to D-12, D-15, D-21 and D-22 before real customers or money.

The full list is in [DECISIONS.md](../DECISIONS.md).

## 5. Where I could be wrong

- **Keycloak in ten days.** It is the most likely technical cause of a lost day. If it is not working by the end of Day 3, we switch to Better Auth and tell you.
- **One configuration mechanism** must be right on Day 4, because six later pieces use it.
- **Estimates** have no history behind them.
- **Legal points** are published facts, not advice.
- **Terms of service** marked **P** were read once by a research agent.

## 6. Checks made

Primary pages read by the main reviewer: OFAC FAQ 1250 and 1257, Treasury sb0519 and sb0686, MiCA article 3, CoinMarketCap terms and prices, Frankfurter, Jibit prices, Didit prices, U-ID services. Library versions and licences came from the npm registry. Contrast was calculated, and all screens were rendered at three widths without sideways scrolling.

**Not done:** no application code, no calls to Iranian exchange APIs, no complete sanctions list search, no test of the owner's servers, no native-speaker review.

## 7. Changed files

| File | Change |
|---|---|
| `DECISIONS.md` | Directive recorded. D-1, D-2, D-4, D-5, D-9, D-13 and D-14 closed or changed. D-16 to D-22 added |
| `PRD.md`, `ARCHITECTURE.md`, `DATABASE.md`, `API.md` | Rewritten or revised for no custody, operator fulfilment and one configuration mechanism |
| `RATES-AND-TELEGRAM.md` | Buy and sell calculation, conflicts, quotes, uncertain results |
| `SECURITY.md`, `TESTING.md` | New threats, roles, first-release proofs |
| `COMPLIANCE.md` | Licensing without custody, Iranian sources, revised gates |
| `ROADMAP.md`, `DELIVERY-PLAN.md` | Ten-day plan, new phases, costs, risk register |
| `PLATFORM-EVALUATION.md` | Self-hosted minimal stack. Rate, KYC and custody sections moved or removed |
| `UI-UX.md`, `design/` | Phoenix colours, dark and light, new screens. Earlier concepts removed, available in git history |
| New: `RATE-SOURCES.md`, `KYC.md`, `ADMIN-CONFIGURATION.md`, this report | |
| `README.md`, first review report | Index updated, superseded notice added |

Unchanged: `AGENTS.md`, `CLAUDE.md`, `REVIEW.md`, `CLAUDE-REVIEW-BRIEF.md`.
