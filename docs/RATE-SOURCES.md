# Rate source research

Checked 2026-12-31. Nothing was signed up for or purchased. **V** means the main reviewer read the primary page. **P** means a primary page read once by a research agent. **S** is a secondary source. **U** is not verified. The APIs of Iranian exchanges were deliberately not called.

## 1. Result

| Need | Development, $0 | First limited public use | Permission needed |
|---|---|---|---|
| Fiat: USD, EUR, TRY | Frankfurter blended rates | Same, as the reference that staff confirm each day | None on its stated terms |
| Crypto: USDT, BTC, ETH | Deterministic mock, plus CoinMarketCap free tier behind staging access control | **Staff-entered manual rate** until a licence is confirmed | CoinMarketCap or CoinGecko, in writing |
| Cross-check | Second mock, Frankfurter for crypto | Frankfurter daily value | Check its crypto providers' terms |
| Iranian rial | Synthetic only | Nothing until counsel advises | Counsel |

**The key finding: "free" and "commercial use" do not mean "may set our prices".** CoinMarketCap's free tier allows commercial use, but [its terms](https://pro.coinmarketcap.com/user-agreement-commercial/) also **V**:
- count **one** website, channel or bot as the licensed product, so website plus Telegram is probably two
- forbid use for the "pricing, settlement or valuation of any financial instrument or financial product" without written consent
- forbid offering content on its own, which a rates-only post may be
- require a visible credit with a link.

So the first public release can run lawfully at $0 only with a daily fiat reference and staff-entered crypto prices. That fits the manual-rate feature you asked for.

**Strongest argument against:** a daily reference is a weak guide on a volatile day, and staff can mistype. The answer is wide margins, short expiry, deviation checks and a second approver. If volume grows, a paid licence of about $35 a month is cheaper than one bad quote.

## 2. Iranian exchanges

OFAC states that Iranian digital asset exchanges are blocked "[regardless of whether](https://ofac.treasury.gov/faqs/1250)" they are on its list **V**. It adds that non-US persons who [transact with the designated ones](https://ofac.treasury.gov/faqs/1257) may face sanctions, including for providing goods, services or technological support **V**.

| Exchange | Named by OFAC | Public price API | Conditions found |
|---|---|---|---|
| Nobitex | **Yes**, [2 June 2026](https://home.treasury.gov/news/press-releases/sb0519), terrorism and Iran authorities **V** | [Documented](https://apidocs.nobitex.ir/market_data/%D8%A2%D9%85%D8%A7%D8%B1-%D8%A8%D8%A7%D8%B2%D8%A7%D8%B1), 20 calls a minute **P** | No uptime promise. Republication not addressed. $90M hack in 2025 |
| Wallex | **Yes**, 2 June 2026 **V** | [Documented](https://api-docs.wallex.ir/), 100 a second **P** | Republication terms not found |
| Bitpin | **Yes**, 2 June 2026 **V** | [Documented](https://docs.bitpin.ir/) **P** | Not found |
| Ramzinex | **Yes**, 2 June 2026 **V** | [Documented](https://documenter.getpostman.com/view/15475713/UyxnD4dH) **P** | Not found |
| Aban Tether | **Yes**, [7 August 2026](https://home.treasury.gov/news/press-releases/sb0598) **V** (named in FAQ 1257) | Not checked | |
| Tabdeal | No designation found | [Documented](https://docs.tabdeal.org/) **P** | Not found |
| Exir, Bit24, OMPFinex | No designation found | [Exir](https://www.exir.io/api/), [Bit24](https://docs.bit24.cash/), [OMPFinex](https://docs.ompfinex.com/) **P** | Not found |

"No designation found" is **not** a clearance, because the rule covers exchanges that are not named. EU and UK lists were not searched directly.

**Recommendation (D-17):** use none of them, including in development. Whether merely reading a free public price counts as dealing with a blocked party is a question for counsel. Technically each would be one small adapter, so waiting costs nothing.

## 3. Iranian price sites

| Source | Cost | Republication |
|---|---|---|
| [AlanChand](https://alanchand.com/media/api) | From 70 USDT a year **P** | Own site with credit. Public republication needs a separate agreement |
| [Navasan](https://www.navasan.tech/en/) | 120 free calls a month, or $55 a year **P** | Written permission needed |
| [Bonbast](https://bonbast.com/webmaster) | From $450 a year, paid in crypto **P** | No republication |
| [TGJU](https://www.tgju.org/terms) | Not found | Written agreement needed |
| [BrsApi](https://brsapi.ir/api-stop-gold-currency-1405/) | Gold and currency feeds discontinued **P** | Public display barred. It cites legal risk inside Iran |

Paying any of them raises the same sanctions question. An operator-entered rial rate also needs legal clearance first. On 6 November 2026 OFAC [designated eight Canadian money businesses](https://home.treasury.gov/news/press-releases/sb0686) over exchanging rials and other currencies for digital assets **V**.

Frankfurter's rial value follows official rates. It was roughly a third lower than one market sample on the day we checked. Never show it as a market price.

## 4. Fiat

| Source | Free terms | Updates | Limits | Use |
|---|---|---|---|---|
| **[Frankfurter](https://frankfurter.dev/)** **V** | Commercial use yes for **blended** rates. Caching allowed. No key. Self-hostable | Once or a few times a day. History from 1948 | No quota. Abuse limits. No uptime promise | **Choose.** It says it is not built for live trading |
| [ECB](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html) **P** | Reuse with source named | Working days, about 16:00 CET | | Cross-check. ECB discourages use for transactions |
| [Central bank of Türkiye](https://www.tcmb.gov.tr/kurlar/today.xml) **P** | [Commercial use needs written permission](https://tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Bottom+Menu/Diger/Kullanim+Sartlari) | Working days | | Only with permission |
| [ExchangeRate-API open](https://www.exchangerate-api.com/docs/free) **P** | Commercial yes, redistribution no | Daily | | Not for the channel |
| [Open Exchange Rates](https://openexchangerates.org/signup) **P** | 1,000 calls a month | Hourly | USD base | Terms unclear for us |
| [UniRate](https://unirateapi.com/pricing) **P** | 200 calls a day, or $9 a month | Hourly | | Redistribution prohibited |
| [fawazahmed0](https://github.com/fawazahmed0/exchange-api) **P** | Public domain dedication, but the upstream rights are unknown | Daily | None | Development check only |

## 5. Crypto

| Source | Free access | Commercial display | Use |
|---|---|---|---|
| **[CoinMarketCap Basic](https://coinmarketcap.com/api/pricing/)** **V** | 15,000 credits a month, 50 calls a minute | Yes, with the conditions in section 1 | Development. Ask for consent |
| [CoinGecko Demo](https://www.coingecko.com/en/api/pricing) **P** | 10,000 calls a month | Commercial licence starts at $35 a month | Paid fallback |
| [CoinPaprika](https://coinpaprika.com/api/pricing/) **P** | 20,000 calls a month | Personal use only | No |
| [CoinCap](https://pro.coincap.io/pricing) **P** | 500 credits a month | **U** | No |
| [Coinbase](https://www.coinbase.com/legal/market_data), [OKX](https://web3.okx.com/ko/help/okx-api-agreement), [Bitfinex](https://www.bitfinex.com/legal/general/market-data/), [Kraken](https://www.kraken.com/legal/global-terms) **P** | Public endpoints | Not without consent | No |
| [Bitstamp](https://www.bitstamp.net/api/) **P** | Public | With a signed licence | Ask if needed |
| [BtcTurk](https://api.btcturk.com/api/v2/ticker?pairSymbol=USDTTRY) **P** | USDT/TRY, no key | No data licence found | Ask if TRY becomes important |
| Pyth, Chainlink | On chain or by key | Depends on plan, **U** | Later |

USDT/TRY can be derived from USDT/USD and USD/TRY. Label it as derived.

## 6. Written confirmations to request

These cost nothing to ask. The owner sends them, because they identify the business.

1. **CoinMarketCap:** website and Telegram channel together, scheduled rate posts, and use as an input to our own buy and sell prices.
2. **CoinGecko** (fallback): the same three uses on the $35 plan.
3. **Sanctions counsel:** Iranian sources, any rial rate, and the effect of the chosen entity's location.

## 7. Not verified

Sanctions lists were not searched for every provider. Terms marked **P** were read once. Actual uptime of any source was not measured. Free tiers can change without notice, which is why every source sits behind an adapter and the manual rate always works.
