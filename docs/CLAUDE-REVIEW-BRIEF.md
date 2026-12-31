# PhoenixExchange — Phase 0 reuse-first technical and product review
Owner request dated 2026-12-31. This is a review and planning assignment, not application implementation.

## Authority and scope
Read every repository document, including the latest owner additions. Confirm actual PR #1 HEAD and tree before reviewing. Review the existing baseline critically and edit any documentation/design artifact that needs improvement on the existing docs/phase-0 branch (non-force fast-forward only). Record each material change and rationale. Preserve confirmed business decisions; if a change requires owner approval label it as a proposal and list alternatives. Keep PR #1 open; no merge, main push, production infrastructure, live money or real provider credentials. No application development in this assignment. ChatGPT performs FIRST product/architecture/code review, Claude implements after approval, Codex independently reviews after FIRST clearance, owner approves merge/production.

## Research and decision matrix
Prefer simple, low-cost, reliable, established open-source/self-hosted or managed components over reinventing commodity systems. Do not use a platform just because it is available. For each domain compare at least one realistic alternative and build vs buy/reuse where relevant:
- Public/user/admin UI (shadcn/ui, Refine, React Admin, alternatives); accessibility and three languages/RTL.
- Identity/MFA/RBAC (Keycloak, Auth0 or equivalents); KYC/AML (Sumsub, Veriff or equivalents).
- Double-entry ledger (TigerBeetle, Formance, PostgreSQL-native approach or alternatives); authoritative ledger, per-asset balancing, atomic holds, exact amounts, race safety, reconciliation and safe external failures.
- Hybrid crypto custody/chain indexing (Fireblocks, BitGo, Alchemy, QuickNode or alternatives); dedicated deposit addresses vs true self-custody, signing isolation, networks, reorgs and treasury.
- Fiat manual payment workflow, future banking integration; rate data fiat/crypto APIs, source selection, rights to redistribute and fallback.
- Telegram Bot API direct lightweight integration vs n8n or alternatives, scheduled channel price publishing, opt-in future customer bot.
- Isolated Iranian IP subscription/provisioning (e.g. WireGuard with vetted management plane); independent legal/provider review, never circumvent financial eligibility.
- Support, email, charting, deployment, monitoring/logging, backup/recovery (Chatwoot, Resend, Lightweight Charts, Sentry, Grafana, Coolify and equivalents).
Names are candidates, not mandated choices. Research current official docs, repos, licenses, and pricing; date observations and link evidence. For each: capabilities/gaps, maturity and maintenance/security, license and data redistribution, deployment complexity, data residency/eligibility, integration effort, cost (free/paid/usage-based with assumptions and uncertainty), lock-in/export/migration, failure modes, alternatives and recommendation. Do not assume any provider serves all target countries; don't invent prices or contractual eligibility. Prefer minimal operational footprint; distinguish necessary from optional. No purchasing or signing up.

## Product, architecture and early Telegram
Retain international target subject to eligibility, EN/FA/TR, central instant exchange only in v1, multi-asset/internal and blockchain wallets, hybrid rates and crypto, manual fiat, cloud hosting, separate IP service and future P2P/order book. Challenge proposed implementation choices and define tradeoffs. Explicitly cover all financial invariants, treasury, reconciliation, custody, KYC, manual fiat maker-checker, access control, secure admin audit and launch controls. Flag owner decisions separately. Phase 1 deliverable includes a working lightweight admin Telegram notification flow for test/health/failure events; mock in CI and optionally sandbox bot when credentials available. Add domain alerts incrementally. Phase 4 delivers automatic website rate refresh from owner-selected APIs and daily channel updates for chosen currencies with configurable schedule from the same validated indicative snapshots. Future customer notification bot: opt-in and secure linkage only. Telegram is never the authority for funds or privileged actions.

## UI research and original concepts
Research design references, cite URLs and explain what design patterns are useful. Produce 2–3 original concepts, not copies: public landing + rate converter, user portfolio/instant exchange/wallets, admin operations (pending deposits/withdrawals/KYC, treasury/reconciliation, rate sources and Telegram notification settings). Include desktop/mobile and Persian RTL examples; optionally English/Turkish samples. Start from navy/gold but propose alternatives. Save original screenshots/wireframes or design mockups under docs/design/ and explain component choices, navigation, accessibility and responsive behavior. Clearly label synthetic data; do not use copyrighted assets without permission. If images cannot be generated, provide annotated wireframes and concrete visual specs instead.

## Planning and estimates
Deliver revised phased roadmap and issue backlog with acceptance criteria/dependencies. Provide optimistic/likely/conservative estimates per phase in person-days and calendar weeks, with assumed contributor capacity, review/CI, integration, rework and contingency; distinguish sequential vs safely parallel work. Estimate time to first visual demo, sandbox MVP, feature-complete staging, audited production readiness and future releases. Separate external waiting (licenses, providers, independent audits) from implementation time. Independently estimate, do not anchor on earlier illustrative 3–5 month figure. Explicitly state blockers and critical path. Give cost scenarios (self-hosted low-cost vs managed) and what can be deferred without compromising financial safety.

## Deliverables
1. docs/reviews/PHASE-0-CLAUDE-REVIEW.md: verdict (APPROVED / APPROVED WITH CHANGES / CHANGES REQUIRED), findings P0–P4 with references, impacts and recommendations; scope/decision matrix and owner questions.
2. docs/PLATFORM-EVALUATION.md: sourced provider/component decision matrix and recommended minimal stack.
3. Revised PRD/architecture/database/security/API/testing/roadmap/UI docs as needed, with a coherent baseline and change log; no unresolved contradictions; owner-dependent proposals marked.
4. docs/DELIVERY-PLAN.md: phases, initial issue backlog, estimates, dependencies, milestone and cost assumptions.
5. docs/design/ concepts and references.
6. Final summary: exact commit/tree, changed files, validation performed, remaining decisions, recommendations and whether Phase 1 is ready for authorization.
Do not start implementation after delivering the review. Return to Product Manager/Owner for approval.
