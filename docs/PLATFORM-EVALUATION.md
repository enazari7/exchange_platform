# Platform evaluation

Checked 2026-12-31. All vendor choices are recommendations. Nothing was purchased or signed up for.

**Evidence grades.** **V** checked twice, including a direct read of the primary page. **P** primary page or package registry, read once. **S** secondary source. **U** not verified. Unmarked rows are P. Prices exclude tax. Vendor pages change, so confirm before contracting.

**No vendor has confirmed that it will serve this business.** Ask in writing first.

## 1. Build or reuse, by module

The money rules are ours. Almost everything around them can be assembled. **Reuse saves an estimated 40% to 50% of the work**, mostly in sign-in and in about 25 admin lists and forms. This is a judgement, not a measurement.

| Module | Decision | Reused | We write | Alternative, and why not |
|---|---|---|---|---|
| Sign-in, reset, second factor, sessions | **Reuse** | Keycloak, Apache-2.0 | Theme, session link | Better Auth if memory is short. Authentik: section 4 |
| Admin lists, forms, filters, export | **Reuse** | shadcn-admin-kit and ra-core, MIT | Field choices, special screens | React-admin, Refine. [Comparison](ADMIN-CONFIGURATION.md#7-tools-compared) |
| Admin work queues and approval screens | Build on reused parts | Same kit | Queue, settlement, payout, price editor | No tool fits approval with our rules |
| Staff permissions | Build on reused parts | `@nestjs/authorization`, MIT | Four tables, role editor, limits | CASL, Casbin, Cerbos: [comparison](PERMISSIONS.md#7-tools-compared) |
| Customer site | Build on reused parts | Next.js, shadcn/ui, next-intl | Pages and flows | |
| Ledger and wallets | **Build** | PostgreSQL, design ideas from pgledger | About ten posting rules | Section 2. Accounting programs do not reserve money or join our transaction |
| Request workflow | **Build** | pg-boss for reminders | One table of steps, one function | Workflow engines such as Temporal: another service for a dozen states |
| Price levels and rate engine | **Build** | An exact decimal library | Rules and checks | No product found that does levels, spreads and markets for an exchange office |
| Rate sources | Small adapters | Frankfurter, manual, mocks | One small file per source | [RATE-SOURCES.md](RATE-SOURCES.md) |
| KYC and customer accounts | Build on reused parts | Admin kit, sharp for images (0.35.5 or newer, older ones have known faults) | Rules, review screen | Didit or others later. [KYC.md](KYC.md#8-other-low-cost-options) |
| Video verification | Build on reused parts | Browser functions, FFmpeg | Challenge, recorder page, review screen | RecordRTC, Uppy and others: [comparison](KYC.md#recording) |
| Treasury, matching, operational profit | **Build** | PostgreSQL | One matching function, suppliers, reports | Accounting programs such as ERPNext or Odoo value stock, but do not know open sales, our ledger transaction or price levels. They can receive our export |
| Automation Center | **Build**, small | pg-boss run history | One page over our own tables | The pg-boss dashboard is made for developers |
| Settings, history, approval | **Build once** | Zod for checks | One mechanism for all | Payload or Directus: second login, second set of permissions |
| Forms from a schema | Not needed | | | react-jsonschema-form suits unknown schemas. Ours are known |
| Files | Build on reused parts | Encrypted disk | Access rules | SeaweedFS or S3 later |
| Website content | Reuse our settings mechanism | Same | Small text editor | Payload if a blog is wanted |
| Translations | **Reuse** | next-intl | The texts, override screen | |
| Reports | Build on reused parts | SQL, admin kit, ExcelJS | Queries | Metabase is a good later addition for free analysis, on a read-only copy |
| PDF | Print page first | The browser | Layout | Gotenberg later, because it handles Persian through a real browser |
| Telegram | **Reuse** | grammY, MIT | Messages, delivery rules | |
| Jobs and schedules | **Reuse** | pg-boss, MIT | Job code | Section 6 |
| Monitoring, backup | **Reuse** | Uptime Kuma, Beszel, restic | Setup | Section 7 |
| Proxy, deployment | **Reuse** | Caddy, Docker Compose | Setup | |
| Email | **Reuse**, free plan | Resend by SMTP. Brevo or Amazon SES as spare | Texts in three languages | Own mail server has poor delivery |

All reused parts above are self-hosted, allow commercial use, cost $0 and can be replaced one at a time. The kit's code lives in our repository, so there is no vendor to lose, but we carry its updates.

**A complete exchange platform is not the answer** (section 3): they are built around order books and custody, which v1 excludes.

**Not used:** Redis, BullMQ, WebSocket, n8n, Coolify, Kamal, a CMS, custody, chain data, managed hosting, paid monitoring, Chatwoot.

## 2. Ledger

The deciding question: can a balance change commit in the **same transaction** as the quote, order and outbox row? Only a ledger in our own database can.

| | In our PostgreSQL | TigerBeetle | Formance | Blnk |
|---|---|---|---|---|
| Same transaction | **Yes** | [No](https://tigerbeetle.com/blog/2025-11-06-the-write-last-read-first-rule/) | No, separate service | No, HTTP service |
| Holds | We model them | [Built in](https://docs.tigerbeetle.com/coding/two-phase-transfers/) | [Enterprise wallets](https://www.formance.com/pricing) | [Built in](https://docs.blnkfinance.com/transactions/inflight/create-inflight) |
| Extra to run | Nothing | [Six replicas advised](https://docs.tigerbeetle.com/operating/cluster/) | A service | A service and [Redis](https://docs.blnkfinance.com/operating/configuration/data-stores) |
| Licence | Ours | Apache-2.0 | MIT core | Apache-2.0 |
| Hosted price | | [From $2,048/month](https://tigerbeetle.com/cloud) | Quote | Usage-based |
| Lock-in | None | Medium | Medium | Medium |

**Decision:** build it, following the design of [pgledger](https://github.com/pgr0ss/pgledger) (MIT). Use pgledger as a reference, not a dependency: it is pre-1.0 with essentially one maintainer.

**Strongest case against:** home-made ledgers fail in rare concurrency cases. Formance [fixed a first-use overdraft race](https://github.com/formancehq/ledger/tags) this very month. We accept this only with property-based and concurrency tests, and an independent review. Without those, choose TigerBeetle.

Medici is rejected: it needs MongoDB and is [limited to JavaScript number precision](https://github.com/flash-oss/medici).

## 3. Complete exchange kits

None is suitable.

| Kit | Finding |
|---|---|
| HollaEx | Closest function. Core matching and chain work run in the [vendor's network](https://www.hollaex.com/resources). [15% revenue share](https://www.hollaex.com/pricing). Licence U |
| OpenDAX, Peatio | [Archived](https://github.com/openware/opendax). Order-book design |
| OpenCEX | Marked ["not maintained"](https://github.com/Polygant/OpenCEX) |

A 2026 audit of an OpenDAX-based exchange found its worst flaw in custom code: a [custody webhook without authentication](https://fidesium.com/audits/yimmit/) that could credit any balance. Our webhook rules answer this directly.

## 4. Identity

| | Licence | Persian and RTL | Step-up | Cost | Concern |
|---|---|---|---|---|---|
| **Keycloak** 26.8 | Apache-2.0 | [Persian 97%, Turkish 99%](https://www.keycloak.org/translations) **V**, [RTL](https://github.com/keycloak/keycloak/pull/29907) | [Yes](https://www.keycloak.org/docs/latest/server_admin/index.html) | [~1.25 GB memory](https://www.keycloak.org/high-availability/multi-cluster/concepts-memory-and-cpu-sizing) | [Frequent security fixes](https://www.keycloak.org/2026/12/keycloak-2683-released) |
| ZITADEL | [AGPL-3.0](https://zitadel.com/blog/apache-to-agpl) | [Persian not listed](https://zitadel.com/docs/guides/manage/customize/texts) | Yes | [Cloud from $100/month](https://zitadel.com/pricing) | December advisories |
| Ory Kratos | Apache-2.0 | We build the UI | Yes | [From $770/year hosted](https://www.ory.com/pricing) | Free edition is [labelled for evaluation](https://www.ory.com/open-source) |
| Auth0 | Proprietary | U | Yes | [From $240/month for WebAuthn](https://auth0.com/pricing) | Highest lock-in |
| Authentik | [MIT, with paid parts](https://raw.githubusercontent.com/goauthentik/authentik/version/2026.8.5/LICENSE) | RTL supported. Persian quality U | Yes | Free core. [Enterprise $0.02 a customer and $5 a staff member a month](https://goauthentik.io/pricing/). [2 GB, 2 cores](https://docs.goauthentik.io/install-config/install/docker-compose/) | Password lockout and richer audit are in the paid edition |
| Better Auth | MIT | We build the UI | Limited | Free | [Twelve flaws fixed in November](https://better-auth.com/blog/security-release-2026-11-03) |

**Decision:** Keycloak. **Against:** it adds a Java service that needs prompt patching. If nobody can own that, Better Auth is simpler, but authentication flaws would then sit inside the financial process.

## 5. Rates, identity checks and custody

- **Rates:** replaced by [RATE-SOURCES.md](RATE-SOURCES.md).
- **Identity checks:** replaced by [KYC.md](KYC.md#7-iranian-providers).
- **Custody and chain data:** out of scope. The earlier comparison of Dfns, Cobo, Fireblocks and others is in the git history at commit `0eab756`. Prices will need checking again.

## 6. Jobs, automation and Telegram

| | Licence | Fits | Problem |
|---|---|---|---|
| **pg-boss** 12.44 | MIT | [Time zones, unique schedule slots](https://pgboss.io/api/scheduling), [joins our transaction](https://github.com/timgit/pg-boss) | One maintainer |
| Graphile Worker 0.18 | MIT | Joins our transaction | [UTC schedules only](https://worker.graphile.org/docs/cron) |
| BullMQ 6.9 | MIT | Mature | Normally needs Redis, and cannot join our transaction there |
| n8n 2.50 | [Sustainable Use](https://docs.n8n.io/sustainable-use-license/) | Visual editing | Critical flaws, [one exploited in the wild](https://nvd.nist.gov/vuln/detail/cve-2025-68613). Would hold our tokens |

**Telegram facts:** about [one message a second per chat and 30 a second overall](https://core.telegram.org/bots/faq). The [sendMessage method](https://core.telegram.org/bots/api) has no idempotency key. grammY 1.48 is actively released. telegraf's last release was February 2024. Telegram has been [blocked in Iran since 2018](https://reclaimthenet.org/internet-blocks/apps/telegram) **S**, so readers there may not see posts.

## 7. Operations on our own servers

| Need | Choice | Size and evidence |
|---|---|---|
| Proxy and certificates | [Caddy](https://github.com/caddyserver/caddy) (Apache-2.0) | Small |
| Uptime | Uptime Kuma (MIT), on the second server | [About 207 MB](https://vpsfolio.com/compare/uptime-kuma-vs-beszel/) **S** |
| Server load | [Beszel](https://www.bitdoze.com/sever-monitoring/) | Under 20 MB **S** |
| Errors, after the first release | [GlitchTip](https://glitchtip.com/documentation/install) | 512 MB recommended |
| Database backup | Nightly encrypted dump, then [pgBackRest](https://pgbackrest.org/news.html) before real money | It was declared unmaintained in April 2026 and resumed in May. Watch it |
| File backup | [restic](https://github.com/restic/restic) (BSD-2) | |
| Malware scanning, before real documents | [ClamAV](https://docs.clamav.net/manual/Installing/Docker.html) | Needs 3 to 4 GB of memory. This decides server size later |
| Object storage | None at first | [MinIO is archived](https://github.com/minio/minio). Do not adopt it |
| Identity | Keycloak | [1,250 MB base](https://www.keycloak.org/high-availability/single-cluster/concepts-memory-and-cpu-sizing) |

**Estimated memory:** about 4 GB in use for the first release, so 8 GB is comfortable. With malware scanning, plan 12 to 16 GB. These are estimates until measured in PR 1.

**Email:** [Brevo](https://help.brevo.com/hc/en-us/articles/208580669) allows 300 a day free. [Resend](https://resend.com/docs/knowledge-base/account-quotas-and-limits) allows 100 a day, and may [stop high-risk businesses](https://resend.com/legal/acceptable-use). **Resend is the owner's choice.** Findings, limits and the spare provider: [SECURITY.md](SECURITY.md#8-email-verification-and-recovery).

**Coolify is rejected:** [repeated critical advisories](https://github.com/coollabsio/coolify/security/advisories), and its panel has root on the server.

## 8. Interface and framework

- **shadcn/ui** has had [built-in RTL since January 2026](https://ui.shadcn.com/docs/changelog/2026-01-rtl). Base UI number fields [accept Persian digits](https://base-ui.com/react/overview/releases).
- **Next.js** had critical remote-code-execution flaws in [December 2025](https://nextjs.org/blog/CVE-2025-66478) and [September 2026](https://nextjs.org/blog/nextjs-security-update-september-22-2026). It is kept for public pages, without secrets, and avoided for the admin app.
- **Prisma 8** became stable on 22 December 2026. Version 7 is [supported until June 2028](https://www.prisma.io/docs/versioning-and-support). Start on 7. Prisma itself advises new projects to use 8, so review this in PR 1.

Package versions were read from the npm registry on 2026-12-31.

## 9. Iranian IP service (outside v1, only if gate GX opens)

WGDashboard (Apache-2.0) fits best technically: [API access and scheduled peer actions](https://deepwiki.com/donaldzou/WGDashboard/4.1-peer-settings-and-configuration) **S**. It must stay on a private network, since its latest release [fixed serious flaws](https://github.com/WGDashboard/WGDashboard/releases). wg-easy's API is [not yet stable](https://wg-easy.github.io/wg-easy/latest/advanced/api/). Firezone does [not support production self-hosting](https://github.com/firezone/firezone). Headscale, NetBird and Netmaker serve company networks, not paid subscribers.

## 10. Not verified

Actual memory use on the owner's servers. Quality of Keycloak's Persian and Turkish wording. Email providers' acceptance of this business. A complete search of security advisories: the main ones were sampled. RTL behaviour of the admin kit we chose, which is the first thing PR 2 tests, and of those we rejected.
