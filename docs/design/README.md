# Design concepts

Three original concepts for review. Every figure is **synthetic sample data**. These are static mockups, not application code.

**Recommendation (D-2):** Concept A as the base, with two parts of Concept C: the case-review screen and the receipt-style quote.

| | A. Night Desk | B. Ember Tiles | C. Open Ledger |
|---|---|---|---|
| Idea | An operations desk: dense, calm, everything in view | A phone app first: large tiles and targets | A bank statement: light, plain, exact |
| Navigation | Side rail, bottom bar on mobile | Floating dock at every size | Top bar, bottom bar on mobile |
| Quote | Panel beside the balances | Two stacked tiles with a ring timer | A receipt with dotted lines |
| Admin | Queue, coverage bars, sources | Lanes of cards | Case review with ledger entries |
| Colour | Deep navy, gold action | Graphite, ember action | Pale green-grey, dark green action |
| Type | IBM Plex Sans | Manrope | Source Serif 4 and Public Sans |
| Best at | Daily operations | Quick customer tasks | Decisions that need care |
| Weak at | First impression for new users | Many assets, long queues | Overview at a glance |

Persian text uses Vazirmatn in all three.

## Concept A: Night Desk

Keeps the owner's navy and gold. Gold is used only for the main action, so it always means "this moves things forward".

![Customer home](screens/a-customer-en-desktop.png)
![Admin overview](screens/a-admin-en-desktop.png)

**Coverage bars** show treasury assets against what we owe customers, with a line at 100%. An asset below the line is paused.

![Rates and Telegram settings](screens/a-settings-en-desktop.png)

This screen covers the owner's rate and channel requirements: sources, licensed surfaces, pairs, schedule, preview, publish, pause, alerts and delivery history.

![Rates and Telegram settings, Persian](screens/a-settings-fa-desktop.png)
![Landing](screens/a-landing-en-desktop.png)
![Mobile: Turkish landing, customer, Persian customer, admin, Persian settings](screens/a-mobile.png)

More Persian screens: [landing](screens/a-landing-fa-desktop.png), [customer](screens/a-customer-fa-desktop.png), [admin](screens/a-admin-fa-desktop.png).

## Concept B: Ember Tiles

![Customer home](screens/b-customer-en-desktop.png)
![Admin lanes](screens/b-admin-en-desktop.png)
![Landing](screens/b-landing-en-desktop.png)
![Mobile](screens/b-mobile.png)

More Persian screens: [landing](screens/b-landing-fa-desktop.png), [customer](screens/b-customer-fa-desktop.png), [admin](screens/b-admin-fa-desktop.png).

## Concept C: Open Ledger

![Customer home](screens/c-customer-en-desktop.png)
![Case review](screens/c-admin-en-desktop.png)

**Case review** puts the whole decision on one screen: who prepared it, which checks passed, and exactly what the ledger will record.

![Case review, Persian](screens/c-admin-fa-desktop.png)
![Landing](screens/c-landing-en-desktop.png)
![Mobile](screens/c-mobile.png)

More Persian screens: [landing](screens/c-landing-fa-desktop.png), [customer](screens/c-customer-fa-desktop.png).

## Accessibility

Contrast ratios, calculated from the palette. The minimum is 4.5 for text and 3 for control borders.

| Pair | A | B | C |
|---|---|---|---|
| Main text | 14.7 | 14.0 | 13.8 |
| Secondary text | 7.7 | 7.0 | 5.5 |
| Text on main button | 9.8 | 7.6 | 8.2 |
| Lowest status colour | 7.2 | 7.6 | 5.9 |
| Control border | 3.6 | Filled, no border | 3.7 |

Status always has an icon and a word. Not yet tested, because these are static: keyboard use, screen readers, focus order and zoom. Phase 1 tests them on real components.

## Persian and RTL

- Layout, navigation and directional arrows mirror. Logos and check marks do not.
- Number columns align right in every language, so digits line up.
- Amounts are isolated from the surrounding text direction. Codes and case numbers stay in Latin characters.
- Persian digits, Persian decimal separators and Persian calendar dates.
- Persian and Turkish wording needs review by a native speaker with financial knowledge before release.

## References

Used for patterns only. No assets, layouts or code were copied.

| Reference | What we took |
|---|---|
| Two images supplied by the Product Owner (OrbitPayout desktop, Lunopay mobile) | Preference for dark, dense desktop views and large mobile controls. The palettes and layouts here are different |
| [Modern Treasury approvals](https://docs.moderntreasury.com/payments/docs/approval-reviews) | Queue shows whose turn it is. An edit restarts approval |
| [Mercury approvals](https://support.mercury.com/hc/en-us/articles/28776049990548-Navigating-approvals) | Separation of duties and dual approval as visible settings |
| [Wise quotes](https://docs.wise.com/guides/product/send-money/quotes) | Display estimate and binding quote are different things |
| [Wise guaranteed rate](https://wise.com/help/articles/2448203/whats-a-guaranteed-rate) | Say exactly how long the price holds |
| [Coinbase fees](https://help.coinbase.com/en/coinbase/trading-and-funding/pricing-and-fees/fees) | Fee and spread shown before confirming |
| [Material Design bidirectionality](https://m2.material.io/go/design-bidirectionality), [Wikimedia Codex](https://doc.wikimedia.org/codex/latest/style-guide/bidirectionality.html) | What mirrors and what does not |
| [State Street Alpha case study](https://annarovedo.com/state-street) | Bars instead of donuts. Tables built around exceptions |
| [Fintech dashboard accessibility pass](https://dwest.foo/work/fintech-dashboard) | Measure contrast, including borders |

## Rebuilding the screens

Sources are in `src/`. They need Node.js and Playwright.

```bash
cd docs/design/src && node build.mjs && node shoot.mjs
```

`shoot.mjs` writes one image per screen and width. The committed images were then reduced in size, and the mobile ones were joined into one sheet per concept. If Playwright is installed elsewhere, set `PLAYWRIGHT_FROM` to that folder. Fonts are under the SIL Open Font License, with licence files in `src/fonts/`.
