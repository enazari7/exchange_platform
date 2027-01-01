# UI and UX baseline

**Confirmed:** Concept A, Night Desk, with the approval screen and receipt from Concept C, in the Phoenix colours, dark and light. Screens: [design/README.md](design/README.md).

## 1. Rules

- **Full price first.** Rate, commission and total are visible, also when the commission is zero, before anything is sent.
- **Orange means "do this".** One main action per panel. Never used for status.
- **Status has an icon and words**, not only a colour.
- **Say what happens next** and who does it.
- **A failure says what happened to the money.**
- **Never pretend.** Sandbox pages say so. Money that has not been checked is never shown as available.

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

| Area | Pages | PR |
|---|---|---|
| Public | Home with calculator, rates at the public level, how it works, services, FAQ | 1, 5 |
| Customer | Home with wallets, own rates and open requests | 4 to 7 |
| | Buy currency, deposit, payment details for one or several accounts, receipt for each | 7 |
| | Ask for a price, offers from staff | 7b |
| | Video recording | 6b |
| | Convert, withdraw. Buy crypto | 10, 11 |
| | Bank accounts, verification, activity, receipts, notices, settings, security | 2 to 9 |
| Admin | Overview with work queues, requests, customers, KYC, bank account checks | 6, 7 |
| | Currencies and rates, price levels, company accounts, staff and roles, audit | 2 to 5 |
| | Enquiries, request for a customer | 7b |
| | Automation Center | 9 |
| | Treasury, suppliers. Open positions, results | 10b, 13b |
| | Commissions | 5 |
| | Alerts, support links, emails, reports, channel posts, content, languages, branding | 8 to 14 |

## 6. Key screens

- **Customer home:** what waits for the customer comes first, then the approximate total, then available and reserved for each currency. The total is marked as approximate. No charts.
- **Payment details:** the exact amount and reference are the largest things on the page. A countdown and the exact end time show how long the price holds. It says whose account must pay, and that a receipt is not yet a credit.
- **Settlement:** staff enter what the bank shows, with the time sent and the time booked, beside the customer's receipt. Three buttons: "Money arrived, credit wallet", "Amount is different", "I am not sure".
- **Price levels:** all levels in one table with the final prices, the safety check in words, a preview for a chosen customer, and the order in which rules apply.
- **Commissions:** all rules in one table, services without a rule, and a preview just below, at and above the threshold.
- **Price validity:** the same table and preview pattern, with one column for each market condition.
- **Rate editor:** settings on one side, each calculation step on the other. History below.
- **Payout and crypto delivery:** progress with names, locked address, one input, two buttons: "Record as sent" and "I am not sure it was sent".
- **Reports:** period, filters, one table per currency.
- **Result:** matched result, commission and costs lead to one net number. Open positions and estimates stand apart, in another panel with the word "estimate". TRY and USD follow with their rate and time. A missing rate reads "not available", never zero.
- **Supplier deals:** "agreed", "partly settled" and "completed" look different. Only completed amounts show a result.
- **Payment instructions, staff:** one line per account, the sum and what is still missing always visible. "Send" works only when it adds up. Each account shows received, reserved and room.
- **Split payment, customer:** total on top, then one card per transfer with its own number, copy buttons, receipt and status. "1 of 2 received".
- **Role editor:** permissions in groups with plain sentences, a summary in words, and who is affected.
- **Automation Center:** problems first. Each line says what happened and has one clear button.
- **Manual quote:** the last valid price and its age beside the input, the result for the customer below.
- **Video:** one instruction at a time, large text, no small print while recording.
- **Channel posts:** schedule in words with the next posts, template with insertable fields, live preview, and a clear choice for an unconfirmed post.
- **Verification:** documents, comparison, and the reason the customer will read.

## 7. Accessibility

WCAG 2.2 AA. Text 4.5:1, borders 3:1, targets 44 px, visible focus, full keyboard use. The quote timer is announced sparingly and never submits anything.

## 8. Components

shadcn/ui, shadcn-admin-kit for admin lists and forms, React Hook Form, next-themes. A chart library only when a chart is needed.

## 9. Support and social button

One round button in the lower corner opens a short list. Built by us, about one small component. No chat system, no outside script, no cost.

| Item | Link we create |
|---|---|
| WhatsApp | `https://wa.me/` + number, with the first message |
| Telegram support | `https://t.me/` + name, with the first message |
| Telegram rate channel | `https://t.me/` + channel |
| Instagram | `https://instagram.com/` + name |
| Other | An `https:`, `mailto:` or `tel:` address |

- **Administrators set** name, icon from a fixed set, link or number, first message, order, languages, hours with time zone, placement (public site, customer area, left or right), on and off. All without a release.
- **Safe links:** known types are built from a checked number or name. Other schemes are refused. Links open in a new tab without passing on where the visitor came from.
- **Outside hours** an item shows when support is back, or is hidden, as set.
- **Privacy:** the first message never contains names, amounts or request numbers. The list says that staff never ask for a password or code.
- **Layout:** right corner in English and Turkish, left in Persian. On phones it sits above the bottom bar and never covers the main button. It is hidden on payment and confirmation steps.
- Keyboard, screen reader and Escape work. With no active item the button does not appear.
