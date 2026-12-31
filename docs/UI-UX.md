# UI and UX baseline

**Confirmed:** Concept A, Night Desk, with the approval screen and receipt from Concept C, in the Phoenix colours, dark and light. Screens: [design/README.md](design/README.md).

## 1. Rules

- **Full price first.** Rate, fee and total are visible before anything is sent.
- **Orange means "do this".** One main action per panel. Never used for status.
- **Status has an icon and words**, not only a colour.
- **Say what happens next** and who does it.
- **A failure says what happened to the money.**
- **Never pretend.** Sandbox pages say so. No balance appears before the ledger exists.

## 2. Colour tokens

Components use token names only. A theme is a set of values.

| Token | Dark | Light | Note |
|---|---|---|---|
| Background | `#0B1220` | `#F6F7F9` | As suggested |
| Surface | `#152238` | `#FFFFFF` | As suggested |
| Raised surface | `#1D2E4A` | `#EEF1F5` | |
| Action | `#F97316` | `#EA580C` | As suggested |
| **Text on action** | **`#0B1220`** | **`#0B1220`** | **White fails:** 2.8 and 3.6, where 4.5 is needed |
| Accent text | `#FFB347` | **`#B45309`** | `#D97706` reaches only 3.2 on white, so it is darkened for text |
| Main text | `#F1F5F9` | `#182337` | As suggested |
| Secondary text | `#A9B6CA` | `#55637A` | |
| Control border | `#667C9F` | `#7C899D` | At least 3:1 |
| Done | `#5FD0A5` | `#12694B` | |
| Waiting | `#93B9FF` | `#2456B8` | Blue, so it is not confused with action |
| Problem | `#FF8FA3` | `#B3203F` | Pink-red, distinct from orange |

One gradient, in the logo and behind the public quote panel. No glow elsewhere.

**Theme choice:** system, dark or light, remembered per device and applied before the first paint, so the page does not flash.

## 3. Type and numbers

IBM Plex Sans for Latin, Vazirmatn for Persian, both open licences and self-hosted. Digits have equal width, and number columns align right in **every** language.

## 4. Languages and direction

- Paths `/en`, `/fa`, `/tr`. English is the default.
- Persian mirrors layout, navigation and directional arrows. Logos, clocks and check marks stay.
- Persian shows Persian digits and calendar dates, and accepts both kinds of digit. Codes, addresses and references stay Latin.
- Turkish text runs about a third longer. Buttons must allow for it.

## 5. Pages

| Area | First release | Later |
|---|---|---|
| Public | Home with calculator, rates, how it works, services, FAQ, sign-in | Legal pages before anything is public |
| Customer | Home, buy crypto, exchange request, activity, verification, settings | Balances, deposit, withdraw, statements, support |
| Admin | Overview, requests, KYC, currencies and rates, channel posts, alerts, website content, staff, audit | Deposits, withdrawals, reconciliation, reports, branding, languages |

The customer home and purchase screens in the concept show balances. They picture the product after Phase 5. In the first release those places show requests and verification status, and "pay from" is a simulated bank transfer.

## 6. Key screens

- **Rate editor:** settings on one side, each calculation step on the other. History below.
- **Request:** progress with names, locked address, one input, two buttons: "Record as sent" and "I am not sure it was sent".
- **Channel posts:** template with insertable fields, live preview, and a clear choice for an unconfirmed post.
- **Verification:** documents, comparison, and the reason the customer will read.

## 7. Accessibility

WCAG 2.2 AA. Text 4.5:1, borders 3:1, targets 44 px, visible focus, full keyboard use. The quote timer is announced sparingly and never submits anything.

## 8. Components

shadcn/ui and the MIT shadcn-admin layout, TanStack Table, React Hook Form, next-themes. A chart library only when a chart is needed.
