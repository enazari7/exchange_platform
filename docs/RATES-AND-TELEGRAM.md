# Rates, price levels and Telegram

Requirements are confirmed. Mechanisms are proposed (D-16). Source research: [RATE-SOURCES.md](RATE-SOURCES.md).

## 1. From reference price to customer price

```mermaid
flowchart LR
  S1[Main source] --> V[Checks]
  S2[Fallback sources<br/>same market] --> V
  M[Manual price<br/>with expiry] --> R
  V -->|accepted| R[(Reference snapshot<br/>numbered, never edited)]
  V -->|refused| AL[Alert, keep or stop]
  R --> E[Price engine<br/>level and customer rules]
  E --> WEB[Website, public level]
  E --> ME[Customer or partner, own level]
  E --> CH[Telegram channel, level of that channel]
  E --> Q[Quotes and requests]
```

The source gives a **reference price** with separate buy and sell values. If a source gives only one value, both are the same. Phoenix then sets its own prices.

| Direction | Formula | Rounding |
|---|---|---|
| We buy | reference buy × (1 − percent) − fixed amount | Down |
| We sell | reference sell × (1 + percent) + fixed amount | Up |

Adjustments are what **we take**, so they are entered as positive numbers. Buy and sell have their own. Percent first, then fixed amount, then limits, then rounding. [Commission](COMMISSIONS.md) is separate and charged once.

## 2. Price levels

Levels such as Public, Standard, Gold or Partner are data. An administrator creates, renames, orders and retires them, sets the default for new customers, and assigns customers. **A price level is not a KYC level and gives no permissions.**

**Which rule applies.** The first one found is used **as a whole**. Rules are never mixed.

1. A special price for this customer and pair, with an end date and reason
2. The customer's level for this pair
3. The default for this pair
4. The general default

Copying the parent's values into a new rule is one click. That gives the convenience of inheritance without hidden combinations.

**Each rule holds:** percent and fixed amount for buy and for sell, smallest and largest price allowed, rounding, or a manual price with an expiry.

**Worked example, USD/TRY** (sample figures, same as the mockup). Reference: buy 43.4200, sell 43.5900.

| Level | We take | We buy | We sell | 1,000 USD costs, free of commission |
|---|---|---|---|---|
| Public | 0.55% + 0.05 | 43.13 | 43.88 | 43,880.00 TRY |
| Standard | 0.45% + 0.04 | 43.18 | 43.83 | 43,830.00 TRY |
| Gold | 0.35% + 0.02 | 43.24 | 43.77 | 43,770.00 TRY |
| Partner | 0.15% + 0.00 | 43.35 | 43.66 | 43,660.00 TRY |

Gold, we sell: 43.5900 × 1.0035 + 0.02 = 43.762565, rounded up to **43.77**.

### Checks before a price rule can be published

| Check | Why |
|---|---|
| Buy is below sell in every level | No negative margin |
| The **lowest** sell price of any level is above the **highest** buy price of any level | Otherwise two customers could earn money by trading through us |
| Going round three currencies never returns more than the start | No loss through inconsistent pairs |
| All checks hold with zero commission | Free transactions must be safe too |
| Change from the published price is within a set limit | Catches typing mistakes |

A special customer price passes the same checks. The preview shows the result for a chosen customer and amount before publishing.

**Pairs without their own rule** are calculated through one pivot currency chosen by the administrator, using our sell price on one side and our buy price on the other. Each pair is stored in one direction only.

### Private prices stay private

- The public address returns the public level and nothing else. Own prices come from a signed-in address that no shared cache may store.
- A partner channel is linked to one level. Its preview names the level in large type, and publishing a non-public level to a new channel needs a fresh sign-in and a typed confirmation.
- Level names and special prices never appear in public pages, public errors or alerts.

### What a request keeps

Source, market, reference prices and time, level, rule version, adjustments, [commission record](COMMISSIONS.md#7-charged-once), accepted price, validity rule and deadline, settlement price. Changing a level or rule later does not change it.

## 3. Sources and settings

**Two kinds of automatic source are confirmed by the owner:** an official interface (API), and a public web page where the operator allows it. Each source stays off until its [permission](RATE-SOURCES.md#permission-for-web-pages) is recorded.

| Per pair, set by staff | Example |
|---|---|
| Main source and fallbacks in order | AlanChand, then Istanbul Exchange, then manual |
| Reader | Chosen from a list. Market and symbol chosen from what the reader finds |
| Reference for buying and for selling | Can come from different fields, or one value for both |
| Unit | Toman or rial, per 1 or per 100 |
| First adjustment of the reference | Percent and fixed, apart for buying and selling. Then [levels and special prices](#2-price-levels) |
| Rounding, decimals, smallest and largest amount | |
| Maximum age, maximum change | 40 minutes, 2% |
| Opening hours, refresh | [Schedule](#refresh-schedules) |
| **Publishing** | By itself, or after a person confirms |
| Manual rate | With end time |

**Test:** reads the source once and shows raw value, mapped value and final prices for each level, without publishing. **Health:** last success, last failure in words, age, success rate of the last days, history of values.

**If a source changes its format,** the reader refuses the answer instead of guessing. Staff choose the fallback or a manual rate. No release is needed. [What needs a developer](OPERATIONS.md#4-where-staff-end-and-a-developer-begins). Staff cannot type a web address or a page pattern: a wrong pattern can silently deliver a wrong number, and a free address can be used to attack our own network.
 Active switch per pair. How long a price holds has [its own rules](WORKFLOWS.md#3-price-validity). All go through [draft, preview and publishing](ADMIN-CONFIGURATION.md).

**Every source belongs to a market:** Istanbul, Tehran or international. These prices can differ by far more than our margin.

| Fallback | Behaviour |
|---|---|
| Same market | Automatic, if the administrator allows it. Alert sent |
| Another market | **Never automatic.** A person sees both prices and decides |
| Nothing valid | A manual rate, or [enquiries answered one by one](OPERATIONS.md#1-enquiries-one-door-for-manual-prices-and-staff-created-requests). Automatic quotes stop |

**Automatic refresh needs no person each time.** People set the rules, and the system applies them within limits. Adapters are written in code and chosen from a list. Nobody can type a web address.

### Refresh schedules

Second-by-second prices are not needed. **Starting values:** every 15 minutes while the market is open (10 is possible), every 60 minutes while it is closed.

| Setting | Detail |
|---|---|
| Market calendar | Opening and closing time, named time zone, weekdays, holidays, special days. One per market. Crypto can be open all week |
| Intervals | One for open, one for closed |
| Overrides | Pair first, then source, then the market's own values |
| Manual refresh | Button per pair or source. At most once a minute, and never above the source's own limit |
| Manual price | With an end time. Automatic values are still fetched and shown beside it |
| Suspension | Stops automatic refresh until a chosen time, with a reason. **The price still ages**, so quotes stop when it is too old |

**Rules:** at opening time a refresh runs at once. One call serves every pair of that source. The form shows how many calls a month the schedule makes and refuses more than the source permits. Ten open hours at 15 minutes and 14 closed hours at 60 minutes make 54 calls a day.

**Maximum age must fit the interval.** The form refuses an age shorter than the interval. Suggested: twice the interval plus 10 minutes, so 40 minutes when open and 130 when closed. One missed refresh then does no harm.

**Four clocks, never mixed**

| Clock | Decides | Example |
|---|---|---|
| Fetching | When we ask the source | 15 or 60 minutes |
| Publishing | When customers see a new price | When a snapshot or price rule is accepted. Can be set to wait for a person |
| Promise | How long a quote may be accepted, and how long the customer may take to pay | [Validity rules](WORKFLOWS.md#3-price-validity) |
| Channel | When Telegram gets a post | 09:00 and 18:00 |

A refresh never changes a price already promised to a customer.

**What slower refresh costs:** the market can move for 15 minutes, or 60 when closed, before our price follows. Margins must cover that. The administrator can also stop new quotes for a pair while its market is closed.

## 4. Checks and conflicts

1. The response has the expected shape and a positive price.
2. The source's own time is within the maximum age.
3. The change since the last accepted value is within the limit.
4. Where a second source of the same market exists, the two agree within a set tolerance.

| Situation | What happens |
|---|---|
| Source down, refused us, or changed its format | Use an allowed fallback, and alert |
| Sources disagree | Accept neither. Keep the current snapshot until its maximum age, and alert |
| Change too large | Hold it. A person confirms it, sets a manual price, or waits |
| Everything fails | The snapshot becomes stale at its maximum age |
| Manual price ends | Return to automatic if healthy. Otherwise stop. Never extend silently |

**Daily sources** such as Frankfurter support information only. For quotes, staff confirm a price each day, prefilled from the reference, with an expiry.

### Stale prices

| Place | Behaviour |
|---|---|
| Website | Always shows the last successful update. When too old, shows "temporarily unavailable". Hides the calculator result |
| Channel | Skips the post |
| Automatic quotes | **Refused, always** |
| Customer | Can [ask for a manual price](OPERATIONS.md#2-when-prices-are-old), not binding until accepted |
| Accepted requests and all other services | Continue |
| Administrators | Critical alert and a task |

## 5. Snapshot

Number, pair, market, source, source time, reference buy and sell, manual or automatic, valid-until time. Every price on every channel is calculated from a snapshot by the one price engine. Nothing else calls a source.

## 6. Quotes

A rate is information. A **quote** is an offer to one customer: both amounts, rate, commission, total, expiry. The server's clock decides. How long a price holds, and what happens when payment is late, is in the [validity rules](WORKFLOWS.md#3-price-validity).

| Code | Customer sees |
|---|---|
| `RATE_STALE` | No automatic price right now. "Ask for a price" |
| `PAIR_PAUSED`, `SERVICE_DISABLED` | This service is paused |
| `AMOUNT_TOO_SMALL`, `AMOUNT_TOO_LARGE` | The limit, with the number |
| `LIMIT_REACHED` | The daily or monthly limit and when it resets |
| `NOT_VERIFIED`, `NOT_ELIGIBLE`, `NO_BANK_ACCOUNT` | The next step, or that we do not serve this country |
| `NOT_ENOUGH_FUNDS` | What is available |
| `QUOTE_EXPIRED` | Nothing charged. Here is a new price |
| `QUOTES_SUSPENDED` | No new prices right now. Open requests continue |
| `LIMIT_REACHED` | Not available for this amount right now |
| `QUOTE_USED` | Shows the first request. No second one is made |

Staff can refuse a request for a listed reason. They can never change its price, amount or address. They can propose [new terms](WORKFLOWS.md#terms-and-proposals), which only the customer can accept.

## 7. Channel posts

Built in PR 12.

- Settings: channel, language, **price level**, currencies and pairs, [schedule](#post-schedules), time zone, template, "only when changed". Preview uses the current snapshot. Several channels, each with its own settings.
- Times are stored as local time plus a named zone such as `Europe/Istanbul`. A time skipped by a clock change runs at the next valid minute, and a repeated one runs once.
- At post time the worker takes the current snapshot, stores its number with the post, and sends.
- "Publish now" uses the approved template and current snapshot. It has its own slot, so it does not replace the scheduled post.
- A late worker posts only within 15 minutes of the planned time, and never after the next slot has begun. After that it marks the slot as missed. Missed posts are not sent later.

### Post schedules

A channel can have several schedules. Each is one of two kinds:

| Kind | Example |
|---|---|
| Fixed times | 09:00 and 18:00 |
| **Repeating in a window** | Every 15 minutes from 09:00 to 21:00, both included: 49 slots |

Each has weekdays, holidays yes or no, a named time zone, start and end date. The form shows the next ten posts and the number per day. The shortest interval is a setting, example 5 minutes.

| Rule | Detail |
|---|---|
| Own clock | Separate from fetching, publishing and [price validity](#refresh-schedules). A post never makes a price binding |
| Two schedules at the same minute | One post. The database allows one per channel and minute |
| Clock change | Skipped local times are not posted in a repeating window. A repeated hour is posted once |
| **Only when changed** | No post if every shown price equals the last confirmed post. Optional: at least one post every few hours |
| No valid price for some pairs | Those lines are left out, or the post is skipped. A setting. An old price is never shown as current |
| No valid price at all | Skipped. **One** alert when it starts and one when it is over, not one per slot |
| Uncertain result | That slot stays `unconfirmed` and is [never repeated](#9-delivery-and-uncertain-results). The next slot runs normally. "Only when changed" compares with the last **confirmed** post |
| Telegram asks to slow down | Waits as told, inside the slot |
| Private levels | A channel has one level. The safeguards in [section 2](#private-prices-stay-private) apply to every schedule |

## 8. Administrator alerts

Alerts go to a private staff group from PR 8. Each later module adds its own.

| Subject | Events |
|---|---|
| Customers | New registration, identity check or video waiting, bank account waiting, **price asked for** |
| Requests | New purchase, deposit, conversion, withdrawal or crypto purchase. Receipt uploaded. Waiting too long. Uncertain |
| Settlement | Payment waiting too long. Deadline near without payment details. Late payment found. Bank reference used before. Second approval waiting, if switched on |
| Sensitive actions | Company account, role, personal limit, assisted registration, mailbox check by staff, opening balance, approval rule or ledger correction changed: to all owners |
| Rates | Source failed, price stale, sources disagree, change held, fallback used |
| Money checks | Ledger check failed, bank difference found |
| System | Started, failed, recovered, job failed, channel post unconfirmed, email limit nearly used |

Each category has a severity, recipients and a switch. Critical events also go by email, because Telegram can be blocked or down. A critical category cannot be left without a recipient.

**Allowed in a message:** event, severity, time, environment, case number, link to the admin app. **Never:** names, contact details, documents, bank details, wallet addresses, amounts tied to a person, keys or tokens.

```
[SANDBOX] Warning
Receipt uploaded, waiting 30 minutes
Request PX-2043
https://admin.example/requests/PX-2043
```

The link opens the normal sign-in and carries no session.

### Approving inside Telegram, later

Wanted by the owner, not in v1. It is added only when all of these exist, with its own review:

- each staff member's Telegram account linked to their Phoenix account, confirmed from the website
- the **same command service** as the website, with the same permissions, limits, claims and approval rule
- buttons that work once, expire within minutes and name one request in one state
- a fresh confirmation in the admin for anything above a small limit
- a complete record, and a switch to turn it off at once.

Being a member of the group never gives permission. What happens when two people act at the same moment is in [WORKFLOWS.md](WORKFLOWS.md#9-website-and-telegram-at-the-same-moment).

## 9. Delivery and uncertain results

| | Inside the platform | Outside, at Telegram or by email |
|---|---|---|
| Guarantee | Each event is saved **once**, by a unique key in the database | None from the provider. A lost answer stays unknown |
| Repeats | Not possible | Admin alert: at most **one** possible repeat, and it says so. Channel post: never by itself |

**The number of tries is counted in our database, before each send.** Automatic retry in the job system is off for these jobs, so a crash, a restart or two workers cannot add tries. Once the count is used up, only a person can send again. Alerts of one kind are combined when many arrive at once.


1. The event and its outbox row are saved together.
2. A worker sends it. Its unique key is destination plus event, or destination plus scheduled slot.
3. The result is recorded.

| Result | Admin alert | Channel post |
|---|---|---|
| Accepted | Done, message ID stored | Done, message ID stored |
| 429 | Wait for the time Telegram gives | Same, inside the 15 minutes |
| Clear refusal, such as removed from the chat | Stop. Alert by email | Stop. Alert |
| Failed before the request was sent | Retry, five times at most | Retry inside the 15 minutes |
| **Timeout, dropped connection or 5xx after sending** | Send once more, marked "possible repeat" | **`unconfirmed`. Never repeated automatically** |

Telegram has [no key that prevents duplicates](https://core.telegram.org/bots/api), so a lost answer cannot be resolved by the software alone. For an unconfirmed post an administrator looks at the channel and chooses:
- **"It is in the channel"** closes the slot.
- **"It is not there, post again"** makes one new attempt, with the current snapshot and the same slot. The person and time are recorded.

The next scheduled time runs normally in either case. If a worker crashes after marking a send as started, the slot also becomes `unconfirmed`.

## 10. Security

- Separate bots and tokens for alerts and channels, and for each environment.
- A chat receives alerts only after someone posts a one-time code in it.
- In v1 bots only send. They act on no command. The code check reads updates only while a destination is being verified.
- The channel bot can only post.

## 11. Implementation

grammY (MIT) called from a pg-boss job. Tests use a fake Telegram server that can simulate every row in section 9. The owner's private sandbox bot is used for the demonstration when available.

## 12. Later: customer bot

Linked by a one-time code confirmed on the website. Shows status, receives receipts and sends notices. It uses the same request commands, so a receipt sent on Telegram and one sent on the website land in the same request, and the second is recognised as a repeat.
