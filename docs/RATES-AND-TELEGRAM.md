# Rates and Telegram specification

Requirements are confirmed. Mechanisms are proposed (D-16). Source research: [RATE-SOURCES.md](RATE-SOURCES.md).

## 1. From reference price to Phoenix rate

```mermaid
flowchart LR
  S1[Main source] --> V[Checks]
  S2[Fallback source] --> V
  M[Manual rate<br/>second approval, expiry] --> C
  V -->|accepted| C[Calculate buy and sell<br/>from published settings]
  V -->|refused| AL[Alert, keep or stop]
  C --> SN[(Snapshot<br/>numbered, never edited)]
  SN --> WEB[Website]
  SN --> CH[Telegram channel]
  SN --> Q[Quote]
```

The outside source gives a **reference price**. Phoenix decides what it buys and sells at.

| Direction | Formula | Rounding |
|---|---|---|
| We buy | reference × (1 + buy percent) + buy fixed amount | Down |
| We sell | reference × (1 + sell percent) + sell fixed amount | Up |

Adjustments carry a sign. Buying normally uses negative values. The percentage is applied first, then the fixed amount, then rounding.

**Worked example, USDT/TRY** (sample figures, same as the mockup)

| | We buy | We sell |
|---|---|---|
| Reference | 43.5000 | 43.5000 |
| Percent: −0.80%, +0.90% | −0.3480 | +0.3915 |
| Fixed: −0.05, +0.05 | −0.0500 | +0.0500 |
| Before rounding | 43.1020 | 43.9415 |
| **Rate, 2 decimals** | **43.10** | **43.95** |

A customer who buys 500 USDT pays 500 × 43.95 = 21,975.00, plus a fee of 150.00: **22,125.00 TRY**. The fee is always separate.

All arithmetic uses exact decimals. Each pair is stored in one direction only, and the reverse is calculated once, not configured separately.

## 2. Settings per pair

Main and fallback source, refresh interval, maximum age, maximum change, buy and sell adjustments, fee, minimum and maximum, decimals, quote time, payment window, active switch. All go through [draft, preview and second approval](ADMIN-CONFIGURATION.md).

A setting is refused if either rate would be zero or negative, or if buy is not below sell.

**Automatic refresh needs no approval each time.** People approve the rules, and the system applies them within limits.

## 3. Checks and conflicts

1. The response has the expected shape and a positive price.
2. The source's own timestamp is within the maximum age.
3. The change since the last accepted value is within the limit.
4. Where a second source exists, the two agree within a set tolerance.

| Situation | What happens |
|---|---|
| Main source fails | Use the fallback, and alert |
| Main and fallback disagree | Accept neither. Keep the current snapshot until its maximum age, and alert |
| Change too large | Hold it. A person confirms it, sets a manual rate, or waits |
| Everything fails | The snapshot becomes stale at its maximum age |
| Manual rate ends | Return to automatic if healthy. Otherwise stop. Never extend silently |

**Daily sources.** Frankfurter publishes once or a few times a day. Its age is counted in working days, so it can support an indicative rate. It must **not** produce quotes by itself. For those pairs, staff confirm a rate each day, prefilled from the reference, with an expiry.

### Stale rates

| Place | Behaviour |
|---|---|
| Website | Shows the last update and "temporarily unavailable". Hides the calculator result |
| Channel | Skips the post |
| Quotes | Refused |
| Administrators | Critical alert |

## 4. Snapshot

Number, pair, reference price, source, source time, settings version, buy, sell, manual or automatic, valid-until time. Website, channel and quotes read only this. None of them calls a source.

## 5. Quotes

A snapshot is information. A **quote** is an offer to one customer.

**Contents:** customer, operation, both amounts, rate, fee, total, network if crypto, snapshot number, settings version, created and expiry time. The server's clock decides. Default time is 60 seconds.

### When a quote is refused

| Code | Customer sees |
|---|---|
| `RATE_STALE` | We cannot price this now. Try again later |
| `PAIR_PAUSED`, `SERVICE_DISABLED` | This service is paused |
| `AMOUNT_TOO_SMALL`, `AMOUNT_TOO_LARGE` | The limit, with the number |
| `LIMIT_REACHED` | The daily or monthly limit and when it resets |
| `NOT_VERIFIED`, `NOT_ELIGIBLE` | The next step, or that we do not serve this country |

### When an accepted quote is refused

| Code | Meaning | Money |
|---|---|---|
| `QUOTE_EXPIRED` | Accepted too late | Nothing charged. Offer a new quote |
| `QUOTE_USED` | Already accepted | Returns the first request. No second one |
| `PRICE_MOVED` | The current rate moved past the tolerance **against us** | Nothing charged. New quote |
| `PAIR_PAUSED` | Paused in between | Nothing charged |

### After acceptance

- An accepted quote creates exactly one request, and the price is fixed.
- **Paid from balance** (after Phase 3): the total is held at once, so the price stands.
- **Paid by bank transfer:** the price stands only until the payment window ends. After that the customer accepts a new price or gets a refund (D-21).
- Staff may still refuse for a listed reason: failed check, payment not received, payer is not the customer, wrong amount, network trouble. A refusal always releases or refunds the full amount.
- Staff can never change the price, amount or address of a request.

## 6. Channel posts

- Settings: channel, language, pairs, one or more daily times, time zone, template. Preview uses the current snapshot.
- Times are stored as local time plus a named zone such as `Europe/Istanbul`. A time skipped by a clock change runs at the next valid minute, and a repeated one runs once.
- At post time the worker takes the current snapshot, stores its number with the post, and sends.
- "Publish now" uses the approved template and current snapshot. It has its own slot, so it does not replace the scheduled post.
- A late worker posts only within 15 minutes of the planned time. After that it marks the slot as missed.

## 7. Administrator alerts

| Release or phase | Events |
|---|---|
| 1 | Service started, health failed or recovered, job failed, test, source failed, rates stale, sources disagree, change held, channel post failed or unconfirmed, new KYC case, new request, request waiting too long, request uncertain, configuration waiting for approval |
| 3 | Ledger check failed |
| 4 | Deposit to match, withdrawal waiting, reconciliation difference |
| 7 | Screening result to review, unusual activity |

Each category has a severity, recipients and a switch. Critical events also go by email, because Telegram can be blocked or down. A critical category cannot be left without a recipient.

**Allowed in a message:** event, severity, time, environment, case number, link to the admin app. **Never:** names, contact details, documents, bank details, wallet addresses, amounts tied to a person, keys or tokens.

```
[SANDBOX] Warning
Request waiting 30 minutes
Case PX-2043
https://admin.example/requests/PX-2043
```

The link opens the normal sign-in and carries no session.

## 8. Delivery and uncertain results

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

## 9. Security

- Separate bots and tokens for alerts and channels, and for each environment.
- A chat receives alerts only after someone posts a one-time code in it.
- Bots send only. They act on no command. The code check reads updates only while a destination is being verified.
- The channel bot can only post.

## 10. Implementation

grammY (MIT) called from a pg-boss job. Tests use a fake Telegram server that can simulate every row in section 8. The owner's private sandbox bot is used for the demonstration when available.

## 11. Later: customer notifications

Opt-in, linked by a one-time code confirmed on the website, with language and event choices. No money movement.
