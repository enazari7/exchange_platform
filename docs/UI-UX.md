# UI and UX baseline

Three original concepts, with desktop, mobile and Persian screens, are in [design/README.md](design/README.md).

**Recommended [Proposed D-2]:** Concept A for structure and colour, with the case-review workspace and receipt-style quote from Concept C.

## 1. Rules

- **Show the amount received first.** Rate, fee and expiry are visible before any confirmation.
- **One accent colour, used only for the main action.** Status always has an icon and a word as well as a colour.
- **No invented data.** Sample screens say so. Stale rates say so.
- **Every waiting state** names what is happening, what comes next and who acts.
- **A failure says what happened to the money.**

## 2. Languages and direction

- Paths `/en`, `/fa`, `/tr`. English is the default. (Proposed)
- Persian mirrors layout, navigation and directional arrows. It does not mirror logos, clocks, check marks or price charts with a time axis.
- Amounts read left to right inside RTL text and are isolated from it. In tables, number columns align right in **every** language, so that digits line up.
- Persian uses Persian digits by default, with an option for Latin digits. Input accepts both. Currency codes, addresses and transaction IDs stay in Latin characters.
- Dates show the Persian calendar in Persian. A date picker for it needs a library.
- Errors are translated from stable codes.

## 3. Pages

**Public:** home with converter, indicative rates, services, help, about, contact, sign in, register, legal pages.

**Customer:** home, exchange, wallets, deposit, withdraw, transfer, activity, rates, notifications, verification, security, support, settings. On mobile: five items at the bottom, the rest under More.

**Admin:** overview, review queue, KYC, deposits, withdrawals, reconciliation, treasury, rates, Telegram, customers, fees and limits, reports, support, staff, audit, settings. Desktop first. On mobile: view, approve, reject and pause.

The IP service pages are removed from the v1 navigation if D-3 is approved.

## 4. Admin review screen

One screen holds the whole decision: the request, who prepared it, the checks with their results, the exact ledger entries that approval will post, and the two actions. Rejecting needs a reason. The maker sees the case but not the approve button.

## 5. Rates and Telegram screens

**Phase 1:** destination, event types, severity, test message, delivery status.
**Phase 4A:** sources with priority, refresh, maximum age and licensed surfaces. Channel pairs, time, zone and languages. Live preview, publish now, pause, history including unconfirmed posts.

## 6. Accessibility

WCAG 2.2 AA. Text contrast at least 4.5:1 and control borders at least 3:1. Touch targets at least 44 px. Full keyboard use with a visible focus. The quote timer is announced sparingly, and expiry never submits anything. Reduced motion is respected.

## 7. Components

shadcn/ui on Base UI (RTL support is built in; portals need an explicit direction), TanStack Table, Recharts where a chart is needed. Lightweight Charts only if price history is added, since it requires a visible TradingView credit. Fonts are self-hosted under the Open Font License.
