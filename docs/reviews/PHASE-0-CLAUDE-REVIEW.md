# Phase 0 review

> **Superseded where it conflicts.** This is the first review, kept as a record. The Product Owner's directive of 2026-12-31 changed scope, custody, KYC, costs and schedule. Read [the revision report](PHASE-0-REVISION-2.md) for the current position. Links to phase numbers, D-numbers, costs and concepts below refer to commit `0eab756`.

| | |
|---|---|
| Reviewer | Claude Code |
| Date | 2026-12-31 |
| Reviewed commit | `c1078d8b67eb15e1775ded00b93b9cc2f727d840` |
| Reviewed tree | `8b6e03d7cd507930c1709986e42c77af7ab69d4e` |
| Pull request | [enazari7/exchange_platform#1](https://github.com/enazari7/exchange_platform/pull/1) |

## 1. Verdict

**APPROVED WITH CHANGES.**

- **Phase 1 is ready to authorise** once the owner decides D-1, D-2, D-4 and D-5 in the [decision register](../DECISIONS.md). It handles no money, no customer data and no regulated activity.
- **Later phases are not yet authorised.** Each has its own decisions and gates.
- **Real money is not close.** Licensing, banking and audits decide that date, not the software.

The first baseline had sound principles: one ledger, double entry, maker-checker, honest failure states, sandbox first. Its gaps were in the legal foundation, in precise ledger rules, and in more infrastructure than the product needs.

This is an engineering review. It is not legal advice, a security audit or an accounting opinion.

## 2. Findings

References are to the reviewed commit. "Resolved in docs" means that the documentation now specifies the answer, not that anything is built.

### P0, critical

| ID | Finding | Impact | Recommendation | State |
|---|---|---|---|---|
| P0-1 | The Iranian IP service sits in the exchange's scope and roadmap (`PRD.md` user journeys, `ROADMAP.md` phase 7) | Sanctions exposure for the whole company. In August 2026 OFAC made Iran's digital asset and technology sectors sanctionable. Could end banking, KYC and custody relationships | Separate project, separate entity, no work without a written opinion | Resolved. Owner approved D-3 on 2026-12-31 |
| P0-2 | No entity or market, while the roadmap leads to launch (`DECISIONS.md` open items, `COMPLIANCE.md`) | Serving EU clients without a licence is a breach since July 2026. A Turkish website alone counts as targeting Türkiye | Start legal work now. Gates G1 to G5. Hold back public Turkish | Gates written. **Owner: D-6, D-7, D-8** |

### P1, high

| ID | Finding | Impact | Recommendation | State |
|---|---|---|---|---|
| P1-1 | Holds are subtracted at read time, and rules are not tied to the database (`DATABASE.md`) | One query that forgets a hold allows overspending | Holds as journals, database-enforced rules, no direct write rights | Resolved in docs |
| P1-2 | "Integer minor units" without a size (`DATABASE.md`) | A 64-bit column overflows at about 9.2 ETH | `NUMERIC(38,0)` | Resolved in docs |
| P1-3 | Rate licences are not considered (`PRD.md` Telegram section) | Several paid plans forbid channel republication. Breach of contract, loss of the feed | Record licensed surfaces per source and enforce them | Resolved in docs. **Owner: D-10** |
| P1-4 | Custody responsibilities "unresolved" (`ARCHITECTURE.md`) | Nobody owns a loss. Webhooks could credit false deposits | Provider holds keys. Two independent approvals. Deposits re-verified | Resolved in docs. **Owner: D-13** |
| P1-5 | Pricing risk is missing. A fixed quote is a free option for the customer | Steady losses to fast traders. Hedge fees can exceed the spread | Short expiry, exposure caps, moved-rate check, coverage stop | Resolved in docs. **Owner: D-11** |
| P1-6 | Dual control is required but staffing is not (`PRD.md` admin) | One owner cannot be both maker and checker | Three authorised people. Approvals engine in Phase 3 | Resolved in docs. **Owner: D-12** |
| P1-7 | Transaction monitoring, wallet screening and Travel Rule appear only as legal topics, with no phase | Launch blocked late | Added to phases 6 and 8 and to costs | Resolved in docs |
| P1-8 | The trust boundary for the web tier is vague (`ARCHITECTURE.md`) | Next.js had critical remote-code flaws in 2025 and 2026 | Web tier without secrets. Admin as a separate static app | Resolved in docs. **Owner: D-1** |
| P1-9 | Public staging or a demo could itself be a public offer | Legal effect before any licence | Staging behind access control until G2 | Resolved in docs |

### P2, medium

| ID | Finding | Recommendation | State |
|---|---|---|---|
| P2-1 | Redis, BullMQ and WebSocket add cost and failure modes without a need | Jobs in PostgreSQL, polling | Resolved in docs (D-1) |
| P2-2 | Rates and channel wait for exchange work they do not need | Split Phase 4. Deliver 4A second | Resolved in docs |
| P2-3 | Reconciliation arrives late | Framework in Phase 3 | Resolved in docs |
| P2-4 | "Ambiguous delivery" is named but not defined for Telegram | Unconfirmed state. No automatic public repeat | Resolved in docs |
| P2-5 | Telegram as the only alert route | Critical alerts also by email | Resolved in docs |
| P2-6 | Identity was to be built in-house | Keycloak, with a named patch owner | Resolved in docs (D-1) |
| P2-7 | Coolify listed as a candidate | Reject for production | Resolved in docs |
| P2-8 | Deposit exceptions undefined: recalls, third parties, wrong network, dust | Listed as requirements. Policies due before phases 5 and 6 | Partly resolved |
| P2-9 | No recovery targets | Proposed targets, provider-independent backup copy | Partly resolved. Confirm at D-15 |
| P2-10 | Account closure, data export and statements missing | Added to PRD | Resolved in docs |
| P2-11 | Official and market rial rates differ by about 44% | Label separately or leave out | Resolved in docs (D-10) |

### P3, low

| ID | Finding | State |
|---|---|---|
| P3-1 | Requirements were dense paragraphs without status labels | Restructured and labelled |
| P3-2 | RTL rules did not cover number columns, digit input or calendars | Added to UI-UX |
| P3-3 | No definition of done per phase | Added to ROADMAP |
| P3-4 | Prisma 8 was nine days old at review time | Start on 7, review in Phase 1 |

### P4, suggestions

| ID | Suggestion |
|---|---|
| P4-1 | Launch with fewer assets. It saves more time than any tool |
| P4-2 | Publish a status page and a fee page |
| P4-3 | Check the name "PhoenixExchange" for trademark conflicts before buying a domain |

## 3. Scope decisions

| Module | Build or reuse | Phase |
|---|---|---|
| Ledger, holds, approvals, reconciliation | Build | 3 |
| Quotes, orders, treasury | Build | 4B |
| Rate engine | Build a thin layer over bought data | 4A |
| Telegram | Thin adapter on a library | 1, 4A |
| Identity | Reuse Keycloak | 2 |
| KYC, screening | Buy | 2, 6, 8 |
| Custody, chain data | Buy | 6 |
| Support | Reuse Chatwoot | 8 |
| UI components | Reuse, own design | 1 |
| Iranian IP | Outside v1 | X |

Comparison and sources: [PLATFORM-EVALUATION.md](../PLATFORM-EVALUATION.md).

## 4. Time and cost

| | Likely | Suggested commitment |
|---|---|---|
| First demo with Telegram alerts | 2.5 weeks | 3 weeks |
| Feature-complete staging | 14 weeks | 18 weeks |
| Audited production readiness | 22 weeks | 27 weeks |

Running cost is about $1,850 to $2,550 a month for a lean launch, and about $10,050 with top-tier vendors. Audits cost $40,000 to $125,000 once. Licences, inventory, staff and legal fees are extra. Assumptions: [DELIVERY-PLAN.md](../DELIVERY-PLAN.md).

## 5. Where I could be wrong

- **Own ledger.** The strongest objection is that dedicated ledgers handle rare race conditions better. I accept the risk only with the tests in `TESTING.md` and an outside review.
- **Keycloak.** It needs quick, regular patching. If nobody owns that, the choice is wrong.
- **Dates.** They depend on review turnaround, which has not been measured yet. Recalculate after Phase 1.
- **Vendors.** None has confirmed it will accept this business.
- **Legal facts.** Official texts were read for the EU, the Turkish website rule and the OFAC determination. Capital amounts and licence durations come from secondary sources.

## 6. Change log

| File | Change |
|---|---|
| `README.md` | Rewritten as an index with status |
| `PRD.md` | Restructured. Every requirement labelled. Exceptions, account closure and monitoring added |
| `ARCHITECTURE.md` | Rewritten. Diagram, stack changes with reasons, money rules, state machines, custody split |
| `DATABASE.md` | Ledger rules, hold model, precision, uniqueness, concurrency |
| `API.md` | Endpoint tables, idempotency, webhook rules, forbidden capabilities |
| `SECURITY.md` | Threat table, separation of duties, emergency controls |
| `COMPLIANCE.md` | Sourced facts and gates G1 to G5 and GX |
| `TESTING.md` | Ledger properties, failure cases, rates and Telegram, accessibility |
| `ROADMAP.md` | Phase 4 split, parallel lanes, legal track, IP separated |
| `UI-UX.md` | RTL and number rules, review screen, components |
| `DECISIONS.md` | Confirmed items kept. Open items became D-1 to D-15 |
| New: `RATES-AND-TELEGRAM.md` | Full specification of the 2026-12-31 requirements |
| New: `PLATFORM-EVALUATION.md` | Sourced comparison |
| New: `DELIVERY-PLAN.md` | Backlog, estimates, costs, risks |
| New: `design/` | Three concepts with sources and screens |
| New: this report | |

Unchanged: `AGENTS.md`, `CLAUDE.md`, `REVIEW.md`, `CLAUDE-REVIEW-BRIEF.md`.

The review itself changed no confirmed decision. The owner approved D-3 on 2026-12-31, after the review was delivered, and the documents were updated to match. D-7, D-8 and D-14 propose to narrow, delay or interpret a confirmed decision, and still wait for the owner.
