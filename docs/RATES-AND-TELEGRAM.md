# Rates and Telegram specification

Covers the Product Owner's requirements of 2026-12-31. Requirements are confirmed. Mechanisms are proposed (D-1).

## 1. Three kinds of price

| Kind | Used for | Binding? |
|---|---|---|
| Indicative rate | Website, Telegram channel, balance estimates | No. Always labelled as information |
| Executable quote | One customer, one pair, one amount, until expiry | Yes |
| Hedge price | What a liquidity venue charges us | Internal only |

## 2. Rate engine (Phase 4A)

```mermaid
flowchart LR
  S1[Source 1] --> V[Validate]
  S2[Source 2] --> V
  S3[Cross-check source] --> V
  V -->|accepted| SN[(Snapshot<br/>immutable, versioned)]
  V -->|rejected| AL[Admin alert]
  O[Approved override] --> SN
  SN --> WEB[Website]
  SN --> CH[Telegram channel]
  SN --> Q[Quote engine<br/>adds spread]
```

**The administrator configures:** active sources, supported pairs, priority and fallback order, refresh interval, maximum age, maximum deviation, spread, and which sources may appear on which surface.

**Sources are adapters, not addresses.** An administrator picks from a list of integrated providers. No screen accepts a URL.

**Validation, in order:**
1. The response has the expected shape, and prices are positive.
2. The observation is newer than the pair's maximum age.
3. The price is within the maximum deviation from the cross-check source and from the last accepted snapshot.
4. If the first source fails, try the next. If all fail, publish nothing.

**Licence control.** Each source records the surfaces it is licensed for (website, channel, pricing), the attribution text and the licence end date. A source without a valid licence for a surface cannot feed it. Most rate APIs restrict republishing, so this is a legal control, not a preference. See [PLATFORM-EVALUATION.md](PLATFORM-EVALUATION.md#5-rates).

**Overrides** need a reason, an expiry and a second approver. They are marked as overrides everywhere internally and end by themselves.

**Snapshot contents:** version, pair, price, observation time, valid-until time, source, override reference, creation time. Snapshots are never edited.

### When rates are stale

| Surface | Behaviour |
|---|---|
| Website | Shows the last update time and "rates temporarily unavailable". Hides the converter result |
| Channel | Skips the post. Never posts an old price as current |
| Quotes | Refused for that pair |
| Administrators | Critical alert |

### Iranian rial
If IRR is ever shown, "official" and "market" must be separate, labelled rates. On 31 December 2026 they differed by about 44%. Whether to show IRR at all is open (D-10).

## 3. Channel publication (Phase 4A)

- Daily by default. Administrators choose pairs, time, time zone and languages, and may add more times.
- Schedules are stored as a local time plus a named zone such as `Europe/Istanbul`, so daylight saving is handled correctly.
- At the scheduled time, the worker takes the **current** snapshot, the same version the website is serving. The post shows the time, the pairs and "for information only". The snapshot version is stored with the post.
- Administrators can preview, publish now, pause, and see history.

Example:
```
Indicative rates
31 Dec 2026, 09:00 (Istanbul)

EUR/USD   1.0870
USD/TRY   43.4800
USDT/USD  0.9996

For information only. Not an offer.
```
(Sample figures.)

## 4. Administrator notifications (Phase 1 onward)

| Phase | Events added |
|---|---|
| 1 | Service started, health check failed or recovered, job failed, test message |
| 2 | KYC case to review, staff role changed, repeated failed staff sign-in |
| 3 | Ledger integrity check failed, approval waiting, reconciliation difference |
| 4A | Source failed, rates stale, price rejected, channel post failed or unconfirmed |
| 4B | Low inventory, coverage below limit, exchange paused, exposure limit reached |
| 5 | Deposit to match, withdrawal to review, withdrawal overdue |
| 6 | Withdrawal in unknown state, large deposit, hot wallet limit, screening hit |
| 8 | Support case overdue, daily summary |

Each event has a severity (information, warning, critical), a destination and an on/off setting. Critical events also go by **email**. One channel is not enough: Telegram can be blocked or down.

### Message content
Allowed: event type, severity, time, environment, an opaque case number and a link to the admin app.

Never: names, contact details, documents, bank details, addresses, keys, tokens, or an amount tied to a person. Bot chats are not end-to-end encrypted.

```
[STAGING] Warning
Withdrawal waiting for second approval
Case WD-2041, 18 min
https://admin.example/cases/WD-2041
```

The link opens the normal sign-in. It carries no session or token.

## 5. Delivery

1. The event and its outbox row commit together.
2. A worker sends it. Each delivery has a unique key: destination, event and, for the channel, the scheduled slot.
3. The result is recorded.

| Result | Action |
|---|---|
| Accepted | Store Telegram's message ID. Done |
| Rejected with 429 | Wait for the time Telegram gives, then retry |
| Clear failure before sending, or a 5xx answer | Retry with increasing delay, five attempts at most, then alert by email |
| **Timeout after sending** | Mark `unconfirmed` |

The Telegram Bot API has no idempotency key, so a timeout may mean the message was posted. For an **admin alert**, retry once and mark it as a possible repeat. For the **public channel**, do not retry. Alert an administrator to look, then confirm or resend.

## 6. Security

- Separate bots, with separate tokens, for administrator alerts and the public channel. Each environment has its own.
- Tokens live in the secret store. The admin app can replace a token but never display it.
- Destinations must be verified by a one-time code posted to the chat before they receive alerts.
- The channel bot has only the right to post messages.
- In v1, bots send only. They process no commands, so Telegram cannot approve, move, configure or reveal anything.

## 7. Implementation

A thin adapter over the Bot API, using grammY (MIT, actively released), called from a pg-boss worker. n8n is not needed for one scheduled post, and would hold the bot token and rate credentials in a system with several critical vulnerabilities in 2025 and 2026.

CI uses a fake Telegram server. Sandbox delivery to a real private chat runs only when the owner supplies a test bot (D-4).

## 8. Future: customer notifications

Opt-in. Linked by a short-lived one-time code confirmed on the website. Language and event preferences, unlink at any time, no money movement.
