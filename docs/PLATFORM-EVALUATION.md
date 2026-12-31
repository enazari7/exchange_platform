# Platform evaluation

Checked 2026-12-31. All vendor choices are recommendations. Nothing was purchased or signed up for.

**Evidence grades.** **V** checked twice, including a direct read of the primary page. **P** primary page or package registry, read once. **S** secondary source. **U** not verified. Unmarked rows are P. Prices exclude tax. Vendor pages change, so confirm before contracting.

**No vendor has confirmed that it will serve this business.** Ask in writing first.

## 1. Recommended minimal stack

Revised for the owner's directive of 2026-12-31: self-hosted first, no custody, manual KYC.

| Need | Recommendation | Approach | Cost | Alternative |
|---|---|---|---|---|
| Ledger, requests, configuration | Our own, in PostgreSQL | **Build** | $0 | None suitable |
| Admin | Own screens on the shadcn-admin layout | Build on a base | $0 | Payload CMS for content |
| Identity | Keycloak | Self-host | $0 | Better Auth |
| KYC | Manual | **Build** | $0 | Didit, later |
| Fiat rates | Frankfurter | Free API, self-hostable | $0 | ECB |
| Crypto rates | Mock and CoinMarketCap free tier in the sandbox, manual rate in public | Free | $0 | CoinGecko at $35 a month |
| Jobs | pg-boss | Library | $0 | Graphile Worker |
| Telegram | grammY | Library | $0 | Plain HTTP calls |
| Files | Encrypted volume | Self-host | $0 | SeaweedFS, later |
| Proxy, deployment | Caddy, Docker Compose | Self-host | $0 | Traefik |
| Monitoring | Uptime Kuma, Beszel | Self-host | $0 | GlitchTip added later |
| Email | Mail catcher in the sandbox, then Brevo or Amazon SES | Buy later | $0 | Own mail server has poor delivery |

Detailed comparisons that moved to their own documents: [rates](RATE-SOURCES.md), [identity checks](KYC.md#6-iranian-providers), [admin tools](ADMIN-CONFIGURATION.md#7-tools-compared).

**Removed:** Redis, BullMQ, WebSocket, n8n, Coolify, Kamal, a CMS, custody, chain data, managed hosting, paid monitoring, Chatwoot, Sumsub and Twelve Data as defaults.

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
| Better Auth | MIT | We build the UI | Limited | Free | [Twelve flaws fixed in November](https://better-auth.com/blog/security-release-2026-11-03) |

**Decision:** Keycloak. **Against:** it adds a Java service that needs prompt patching. If nobody can own that, Better Auth is simpler, but authentication flaws would then sit inside the financial process.

## 5. Rates, identity checks and custody

- **Rates:** replaced by [RATE-SOURCES.md](RATE-SOURCES.md).
- **Identity checks:** replaced by [KYC.md](KYC.md#6-iranian-providers).
- **Custody and chain data:** out of scope until Phase 20 or later. The earlier comparison of Dfns, Cobo, Fireblocks and others is in the git history at commit `0eab756`. Prices will need checking again.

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
| Errors, after Day 10 | [GlitchTip](https://glitchtip.com/documentation/install) | 512 MB recommended |
| Database backup | Nightly encrypted dump, then [pgBackRest](https://pgbackrest.org/news.html) from Phase 3 | It was declared unmaintained in April 2026 and resumed in May. Watch it |
| File backup | [restic](https://github.com/restic/restic) (BSD-2) | |
| Malware scanning, before real documents | [ClamAV](https://docs.clamav.net/manual/Installing/Docker.html) | Needs 3 to 4 GB of memory. This decides server size later |
| Object storage | None at first | [MinIO is archived](https://github.com/minio/minio). Do not adopt it |
| Identity | Keycloak | [1,250 MB base](https://www.keycloak.org/high-availability/single-cluster/concepts-memory-and-cpu-sizing) |

**Estimated memory:** about 4 GB in use for the first release, so 8 GB is comfortable. With malware scanning, plan 12 to 16 GB. These are estimates until measured on Day 1.

**Email:** [Brevo](https://help.brevo.com/hc/en-us/articles/208580669) allows 300 a day free. [Resend](https://resend.com/docs/knowledge-base/account-quotas-and-limits) allows 100 a day, and may [refuse high-risk businesses](https://resend.com/legal/acceptable-use). Check each provider's rules on currency exchange before relying on it.

**Coolify is rejected:** [repeated critical advisories](https://github.com/coollabsio/coolify/security/advisories), and its panel has root on the server.

## 8. Interface and framework

- **shadcn/ui** has had [built-in RTL since January 2026](https://ui.shadcn.com/docs/changelog/2026-01-rtl). Base UI number fields [accept Persian digits](https://base-ui.com/react/overview/releases).
- **Next.js** had critical remote-code-execution flaws in [December 2025](https://nextjs.org/blog/CVE-2025-66478) and [September 2026](https://nextjs.org/blog/nextjs-security-update-september-22-2026). It is kept for public pages, without secrets, and avoided for the admin app.
- **Prisma 8** became stable on 22 December 2026. Version 7 is [supported until June 2028](https://www.prisma.io/docs/versioning-and-support). Start on 7. Prisma itself advises new projects to use 8, so review this at Phase 1.

Package versions were read from the npm registry on 2026-12-31.

## 9. Iranian IP service (outside v1, only if gate GX opens)

WGDashboard (Apache-2.0) fits best technically: [API access and scheduled peer actions](https://deepwiki.com/donaldzou/WGDashboard/4.1-peer-settings-and-configuration) **S**. It must stay on a private network, since its latest release [fixed serious flaws](https://github.com/WGDashboard/WGDashboard/releases). wg-easy's API is [not yet stable](https://wg-easy.github.io/wg-easy/latest/advanced/api/). Firezone does [not support production self-hosting](https://github.com/firezone/firezone). Headscale, NetBird and Netmaker serve company networks, not paid subscribers.

## 10. Not verified

Actual memory use on the owner's servers. Quality of Keycloak's Persian and Turkish wording. Email providers' acceptance of this business. A complete search of security advisories: the main ones were sampled. RTL behaviour of the admin tools we rejected.
