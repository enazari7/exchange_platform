# Platform evaluation

Checked 2026-12-31. All vendor choices are recommendations. Nothing was purchased or signed up for.

**Evidence grades.** **V** checked twice, including a direct read of the primary page. **P** primary page or package registry, read once. **S** secondary source. **U** not verified. Unmarked rows are P. Prices exclude tax. Vendor pages change, so confirm before contracting.

**No vendor has confirmed that it will serve this business.** Eligibility depends on the legal entity and customer countries, which are open. Ask each vendor in writing first.

## 1. Recommended minimal stack

| Need | Recommendation | Approach | Runner-up |
|---|---|---|---|
| Ledger | Our own, inside PostgreSQL | **Build** | TigerBeetle |
| Exchange, quotes, treasury | Our own | **Build** | None suitable |
| Identity | Keycloak | Self-host | Better Auth |
| KYC | Sumsub or Didit, behind an adapter | Buy | Veriff |
| Name screening | Included with KYC, or OpenSanctions API | Buy | |
| Wallet screening | Global Ledger class of vendor | Buy | TRM, Elliptic |
| Custody | Dfns or Cobo, after a sandbox test | Buy | Fireblocks |
| Chain data | QuickNode | Buy | TronGrid, own node |
| Fiat rates | Twelve Data, with ECB data as a check | Buy | Frankfurter only |
| Crypto rates | CoinGecko | Buy | Pyth |
| Jobs and schedules | pg-boss | Library | Graphile Worker |
| Telegram | Direct Bot API with grammY | Library | Plain HTTP calls |
| UI | shadcn/ui, Base UI, TanStack Table | Library | React-admin |
| Support | Chatwoot Community, isolated | Self-host | In-app cases |
| Email | Amazon SES behind an adapter | Buy | Postmark |
| Errors, metrics | Sentry or GlitchTip, Grafana Cloud | Buy | Self-host |
| Hosting | Provider with managed PostgreSQL | Buy | |
| Deployment | Kamal | Tool | Docker Compose |

**Removed as unnecessary:** Redis, BullMQ, WebSocket, n8n, Coolify, a separate ledger service, any exchange kit.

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

## 5. Rates

**A paid "commercial" plan often does not allow republishing in a public channel.** This is the main finding here. Get written permission for three uses: website, channel, and as a basis for quotes.

| Source | Price | Refresh | Website | Public channel |
|---|---|---|---|---|
| **Twelve Data** Venture | [$149/month](https://twelvedata.com/pricing-business) **V** | 1 minute or better | Yes | "Redistribution needs a separate agreement" **V** |
| [Frankfurter](https://frankfurter.dev/) | Free, MIT, self-hostable | Daily reference | Yes | Yes, for blended rates |
| [ECB](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html) | Free | Working days | Yes, cite source | Yes. Use for transactions is discouraged |
| Open Exchange Rates | [$12 to $97/month](https://openexchangerates.org/signup) | 60 to 5 minutes | [Unclear](https://openexchangerates.org/terms) | Unclear |
| ExchangeRate-API | [$10 to $30/month](https://www.exchangerate-api.com/#pricing) | 60 to 5 minutes | | [Not permitted](https://www.exchangerate-api.com/terms) |
| Xe | [From $599/year](https://www.xe.com/xecurrencydata/) | Daily | With a link | [Not permitted](https://help.xe.com/hc/en-gb/articles/42977361080721-Xe-currency-data-API-terms-of-use) |
| **CoinGecko** Basic | [$35/month](https://www.coingecko.com/en/api/pricing) | From 10 s | Yes, [with credit](https://www.coingecko.com/en/api_terms) | Confirm in writing |
| CoinMarketCap | [From $29/month](https://coinmarketcap.com/api/pricing/) | From 5 s | [One product only](https://pro.coinmarketcap.com/user-agreement-commercial/) | Counts as a second product |
| Pyth | [From $500/month](https://app.pyth.com/products?audience=business) | 1 s | Clear display rights | Confirm |
| Coinbase, Kraken public APIs | | Live | [Consent needed](https://www.coinbase.com/legal/market_data) | [Consent needed](https://www.kraken.com/legal/global-terms) |

**Decision:** Twelve Data and CoinGecko, with ECB or Frankfurter as an independent check. **Against:** if channel permission is refused or costly, publish our **own** customer rates in the channel. Counsel should confirm whether a derived price is still covered by the source's terms.

**Rial:** mainstream sources follow the official rate. On 31 December the official and market rates were [about 44% apart](https://alanchand.com/en/iran-official-exchange-rate). Paying an Iranian data vendor is itself a sanctions question.

## 6. Custody and chain data

| Provider | Published price | BTC, ETH, TRON | Note |
|---|---|---|---|
| **Dfns** Basic | [$8,000/year](https://www.dfns.co/pricing) **V** | [Yes](https://docs.dfns.co/networks) | 3 networks, 10,000 wallets, **1,000 signatures a month**. Deposit sweeps use signatures |
| **Cobo** | [$299 or $999/month](https://www.cobo.com/pricing) plus volume overage | Yes | Pricing page dated 2025. Reconfirm |
| Safeheron | [$5,750/year](https://safeheron.com/pricing/) | BTC U | Sweeping costs extra |
| Utila | [$699/month](https://utila.io/pricing) | Yes | Only 250 active wallets |
| Turnkey | [From $0.10 a signature](https://www.turnkey.com/pricing) | Signing only | We would build deposits and sweeping. Excludes [Iran-resident end users](https://www.turnkey.com/legal/terms) |
| Fireblocks | [From $36,000/year](https://www.fireblocks.com/pricing/) after a limited $999/month offer | Yes | Most complete. Free sandbox |
| BitGo | [By agreement](https://www.bitgo.com/resources/billing-methodology/) | Yes | |
| Circle | Low | [No BTC or TRON](https://developers.circle.com/wallets/supported-blockchains) | Rejected |
| Tatum | From $49/month | | Not shortlisted. Its established wallet endpoints [end on 25 January 2027](https://docs.tatum.io/docs/v3-wallets-migration-to-smartwallets), and the replacement product is new |
| BTCPay, mpcium | Free | Partial | Not exchange custody. Self-run keys are not for v1 |

**Decision:** test Dfns and Cobo in sandbox with TRON USDT, then choose. **Against:** Fireblocks costs more than four times as much as Dfns Basic, but a bank or regulator may prefer it. Check key export before signing: it is the main protection against lock-in.

**Chain data:** [QuickNode](https://www.quicknode.com/pricing) at $49/month has [webhooks for BTC, ETH and Tron](https://www.quicknode.com/webhooks). [Alchemy](https://www.alchemy.com/docs/reference/address-activity-webhook) documents address webhooks only for EVM and Solana. [TronGrid](https://www.trongrid.io/price) has a useful free tier.

**Hedging:** start by hand on a spot venue, after netting customer flow. Kraken's [entry taker fee is 0.80%](https://blog.kraken.com/product/pro/new-kraken-pro-fee-tiers) and Bitstamp's [0.40%](https://www.bitstamp.net/fee-schedule/). Ask for written permission to hedge customer flow.

## 7. KYC, screening, monitoring

| Vendor | Published price | Minimum | Note |
|---|---|---|---|
| **Sumsub** Compliance | [$1.85 a check](https://sumsub.com/pricing/) | $299/month | Includes AML and proof of address |
| **Didit** | [$0.73](https://didit.me/pricing) for the same three parts | None | Acceptance by regulators U |
| Veriff | [$0.80 to $1.89](https://www.veriff.com/plans) | $49 to $209/month | Short retention |
| Persona | [From $250/month](https://withpersona.com/pricing) | 12 months | |

**Decision:** decide after testing both leaders on real Turkish and Persian-script samples. The regulator or bank may choose for us.

- **Names:** [OpenSanctions](https://www.opensanctions.org/api/) from €0.10 a query. Its open data is not free for commercial use.
- **Wallets:** [Global Ledger $9,000/year](https://globalledger.io/pricing) with API. Elliptic [$50,000 or more](https://web3infraguide.com/blockchain-analytics-tools/) **S**. Do not build on Chainalysis's free oracle, [reported as retired](https://clearlist.xyz/oracle-migration) **S**.
- **Monitoring:** a small rules set in the application at launch. [Marble](https://raw.githubusercontent.com/checkmarble/marble/main/LICENSE) (Elastic License, not open source) is the option for later.

## 8. Jobs, automation and Telegram

| | Licence | Fits | Problem |
|---|---|---|---|
| **pg-boss** 12.44 | MIT | [Time zones, unique schedule slots](https://pgboss.io/api/scheduling), [joins our transaction](https://github.com/timgit/pg-boss) | One maintainer |
| Graphile Worker 0.18 | MIT | Joins our transaction | [UTC schedules only](https://worker.graphile.org/docs/cron) |
| BullMQ 6.9 | MIT | Mature | Normally needs Redis, and cannot join our transaction there |
| n8n 2.50 | [Sustainable Use](https://docs.n8n.io/sustainable-use-license/) | Visual editing | Critical flaws, [one exploited in the wild](https://nvd.nist.gov/vuln/detail/cve-2025-68613). Would hold our tokens |

**Telegram facts:** about [one message a second per chat and 30 a second overall](https://core.telegram.org/bots/faq). The [sendMessage method](https://core.telegram.org/bots/api) has no idempotency key. grammY 1.48 is actively released. telegraf's last release was February 2024. Telegram has been [blocked in Iran since 2018](https://reclaimthenet.org/internet-blocks/apps/telegram) **S**, so readers there may not see posts.

## 9. Hosting and operations

| Setup | Monthly estimate |
|---|---|
| Hetzner app servers, load balancer, storage | about €75 |
| plus [Ubicloud](https://www.ubicloud.com/docs/about/pricing) PostgreSQL with standby | about $156 |
| DigitalOcean, standard database | about $247 |
| AWS Frankfurt, base components | about $241, plus storage and traffic |
| OVH | about €235, plus storage |

These are our sums from published unit prices.

- Hetzner [raised prices twice in 2026](https://www.heise.de/en/news/Up-to-200-percent-Cloud-hoster-Hetzner-adjusts-prices-again-11333037.html). Its terms include an [export-control list](https://www.hetzner.com/legal/export-controlled-and-sanctioned-countries) that names Iran. Get written acceptance.
- **Coolify is rejected for production:** [repeated critical advisories](https://github.com/coollabsio/coolify/security/advisories), and its panel has root on every server. [Kamal](https://github.com/basecamp/kamal/releases) has no control panel to attack.
- **Backups:** managed point-in-time recovery plus an encrypted copy elsewhere. [pgBackRest](https://pgbackrest.org/news.html) was declared unmaintained in April 2026 and has since resumed. Barman is the fallback.
- **Monitoring:** [Sentry Team $29](https://sentry.io/pricing/) or [GlitchTip $15](https://glitchtip.com/pricing), and the [Grafana Cloud](https://grafana.com/pricing/) free tier. Self-hosted Sentry needs [16 GB of memory at least](https://develop.sentry.dev/self-hosted/).
- **Support:** Chatwoot has [Persian and RTL](https://www.chatwoot.com/features/multilingual). Audit logs need a [paid plan](https://www.chatwoot.com/pricing/self-hosted-plans). Keep it away from the core database.
- **Email:** [Amazon SES](https://aws.amazon.com/ses/pricing/) at $0.16 per 1,000. Resend may [refuse high-risk businesses](https://resend.com/legal/acceptable-use).

## 10. Interface and framework

- **shadcn/ui** has had [built-in RTL since January 2026](https://ui.shadcn.com/docs/changelog/2026-01-rtl). Base UI number fields [accept Persian digits](https://base-ui.com/react/overview/releases).
- **Refine** last released its core in April 2026. **React-admin** is active, and faster for simple forms, but approvals and ledger views are custom work either way.
- **Next.js** had critical remote-code-execution flaws in [December 2025](https://nextjs.org/blog/CVE-2025-66478) and [September 2026](https://nextjs.org/blog/nextjs-security-update-september-22-2026). It is kept for public pages, without secrets, and avoided for the admin app.
- **Prisma 8** became stable on 22 December 2026. Version 7 is [supported until June 2028](https://www.prisma.io/docs/versioning-and-support). Start on 7. Prisma itself advises new projects to use 8, so review this at Phase 1.

Package versions were read from the npm registry on 2026-12-31.

## 11. Iranian IP service (only if gate GX opens)

WGDashboard (Apache-2.0) fits best technically: [API access and scheduled peer actions](https://deepwiki.com/donaldzou/WGDashboard/4.1-peer-settings-and-configuration) **S**. It must stay on a private network, since its latest release [fixed serious flaws](https://github.com/WGDashboard/WGDashboard/releases). wg-easy's API is [not yet stable](https://wg-easy.github.io/wg-easy/latest/advanced/api/). Firezone does [not support production self-hosting](https://github.com/firezone/firezone). Headscale, NetBird and Netmaker serve company networks, not paid subscribers.

## 12. Not verified

Vendor eligibility for this business. Permission to publish rates in a channel. Country terms of Dfns, Cobo and Safeheron. HollaEx's licence. Persona and Entrust check prices. TRY coverage at Open Exchange Rates, though Twelve Data lists it. Ubicloud's exact standby price. No API was called live, because this environment blocks those hosts.
