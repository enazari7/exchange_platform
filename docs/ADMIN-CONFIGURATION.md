# Administrator configuration

Goal: a normal, non-technical administrator runs the platform through forms, with previews and safe limits. The goal is **confirmed**. How the office keeps working when automation fails: [OPERATIONS.md](OPERATIONS.md). The mechanism is proposed (D-16).

## 1. One mechanism for everything

Every setting is a **configuration revision**: a versioned document of a known type, checked by a schema.

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> draft: edit, preview
  draft --> published: preview, confirm
  draft --> waiting: only if second approval is on
  waiting --> published: second approval
  waiting --> draft: sent back
  published --> replaced: newer version published
  replaced --> draft: restored as a new draft
```

- A published version never changes. Restoring an old one creates a new draft, which is published in the same way.
- The same schema checks the form, the API and any import.
- Quotes, posts and KYC cases store the version they used.
- Publishing and its audit record happen in one transaction. The change takes effect within seconds, with no redeployment.
- Two people editing the same draft: the second save is refused and shows what changed.

### Publishing at the same time

Price levels, special prices, commissions, validity, exposure limits, calendars, currencies and pairs depend on each other. They form **one pricing group**.

1. A publication may contain several drafts. All become active together or none does.
2. Publishing takes one lock for the group. The second publisher waits, usually for a moment.
3. Under the lock, the drafts are checked **together with what is active now**: margins, round trips, overlaps, missing defaults.
4. If anything in the group changed since the preview, publishing stops: "Prices changed after your preview. Look again."
5. The publication gets the next number. A quote reads all its rules from **one** number and stores it, so it can never mix old and new rules.

The database also refuses two active versions of one setting and two overlapping rules. Other settings use the same steps in their own group.

## 2. Who can change what

| Risk | Settings | To publish |
|---|---|---|
| Low | Website text, FAQ, service descriptions, banners, translations, **support and social links**, alert recipients for non-critical events | One person with that permission, after preview |
| High | Currencies, pairs, sources, price levels, special prices, **commission rules**, price validity rules, **exposure limits**, market hours, refresh schedules, limits, manual prices, **company bank accounts and payment instructions**, claim times, channels, schedules, post templates, KYC and bank account rules, retention, critical alert recipients, branding, customer message and email templates | One person with that permission, after preview, with a fresh sign-in. Company accounts also alert all owners |
| Owner | Approval rules, payout limits, opening balances | An owner, with a fresh sign-in |
| Roles | Roles, permissions, personal limits | A person with that permission, inside [what they hold themselves](PERMISSIONS.md#6-what-nobody-can-do), fresh sign-in, reason |
| Emergency | Pause a pair, service or channel | **Any one** authorised person, at once. Resuming needs a fresh sign-in |

Permissions exist **before** any setting can be changed: sign-in is PR 2, settings are PR 3, the role editor is PR 3b, prices are PR 5. Which permission each group needs: [list](PERMISSIONS.md#3-permissions). Second approval exists as an [approval rule](WORKFLOWS.md#8-who-may-do-what) per action and starts switched off (D-23).

## 3. Screens

| Area | The administrator can | PR |
|---|---|---|
| Company accounts: bank, cashbox, coin stock | Add an account with bank, country, currency, holder, account number, card number, IBAN or Sheba. The form asks only for fields that fit the country and checks their digits. Mark what customers see. Switch receiving and paying on or off. Daily and monthly limits, instructions per language, evidence of the right to use it, internal notes, history | 3 |
| Currencies and pairs | Add, activate, set decimals, units and limits | 3, 5 |
| Rate sources | For each pair: main source, fallbacks, symbol, separate buy and sell, adjustments, age and change limits, publish by itself or after confirmation, manual rate, test, health. [Details](RATES-AND-TELEGRAM.md#3-sources-and-settings) | 5 |
| Market hours and refresh | Calendar, holidays, both intervals, overrides, refresh now, suspend until a time | 5 |
| Price levels | Create, rename, set default, set rules per pair, special customer prices, preview | 5 |
| Price validity | Rules for quote validity and payment deadline by customer, level, pair, currency, service, amount and market condition. Volatile switch, preview. [Rules](WORKFLOWS.md#3-price-validity) | 5 |
| Exposure limits | Open requests, locked amounts per customer, currency, pair, service, level and company. Unpaid requests. Safety reserve and what happens when stock is short. Shows current use. [Rules](WORKFLOWS.md#10-exposure-limits) | 5, enforced in 7 |
| Commissions | Rules by service, customer, level, pair and currency. Threshold, percent, fixed, minimum, maximum, exemptions, on and off, preview around the threshold. [Rules](COMMISSIONS.md) | 5 |
| Customers | Search, change price level, block, see history | 5, 6 |
| KYC and bank account rules | Fields, document front and back, by country, level and risk, reasons, instructions | 6 |
| Video rules | Required or not, texts and movements per language, length, size, time limits, tries, retention. [Table](KYC.md#the-challenge) | 6b |
| Requests | Work queues, take, assign, release, several payment instructions, notes, approve, investigate | 7, 10, 11 |
| Enquiries | Manual quotes, requests for a customer, origins, longest validity, largest distance from the reference | 7b |
| Automation Center | [State and actions](OPERATIONS.md#3-automation-center) for sources, email, Telegram, jobs, backup | 9 |
| Treasury | Opening balances, suppliers, supplier deals, own transfers, costs | 4, 10b |
| Positions and results | Open lots, matched results, closing a day. Settings: closing time, time zone, and the price level for TRY and USD in reports (default Public). The [version at the closing time](TREASURY-AND-PNL.md#what-counts-at-the-closing-time) counts. The matching order is fixed, not a setting | 13b. First values installed in 7 |
| Approval rules | One or two people per action, and from which amount. Time after which a claim ends | 3, 7 |
| Payout limits | Per payout, person and day. Number of attempts. Age of the daily comparison | 10 |
| Support and social button | Items with name, icon, link, WhatsApp number, Telegram name, first message, order, languages, hours, placement, on and off. [Rules](UI-UX.md#9-support-and-social-button) | 8 |
| Customer notifications | Events by channel and level, texts per language, logo, sender name, preview, test, history, send again, allowance. Links and expiry are fixed. [Details](NOTIFICATIONS.md) | 8 |
| Alerts | Recipient, categories, severity, test button, delivery history | 8 |
| Channel posts | Several channels. Level, language, fixed times or repeating windows, weekdays, time zone, only when changed, pairs, template, preview, publish now, pause, history. [Schedules](RATES-AND-TELEGRAM.md#post-schedules) | 12 |
| Reports | Filters, periods, export | 9, 13 |
| Website content | Home text, services, FAQ, announcements, per language, with preview | 14. Seeded text before that |
| Languages | Change texts, see missing ones | 14 |
| Branding | Logo, accent choices that pass contrast checks, contact details | 14 |
| Staff, roles, limits | [Role editor](PERMISSIONS.md#2-roles), personal limits, activate, suspend, end sessions, activity, history | 3b. Plain form for limits in 3 |
| Service switches | Turn a service, pair or currency on or off | 3 |
| Import and export | A file without secrets. Import creates a draft and shows differences | 14 |

A company account with open requests can be closed for new ones, but not deleted. The amounts already used today count towards its limits.

## 4. Help for the administrator

- Plain labels: "When we sell", not "ask spread".
- Every number shows its effect. The rate form shows each step from reference price to final price.
- A warning when a change is unusual: a rate more than 2% from the published one, buy above sell, or a price below cost.
- Errors say what to do.
- Short help text beside each field, in three languages.

## 5. Templates

Templates contain text and a fixed list of fields such as `{{date_time}}`, `{{rate_table}}` and `{{notice}}`, inserted with buttons.

- No logic, scripts, loops or web addresses for images.
- Unknown fields are refused when saving.
- Every value is escaped for Telegram or email.
- Length is checked after filling in.
- A test goes to a private chat before the public channel.

We write this small replacer ourselves, about a page of code. LiquidJS had a [critical code-execution flaw](https://github.com/advisories/GHSA-gf2q-c269-pqgc) in admin-supplied templates, and Handlebars has [repeated critical advisories](https://github.com/handlebars-lang/handlebars.js/security/advisories).

## 6. What never appears

SQL, scripts, free-form HTML, a web address for a data source, a stored secret, or a balance field. A bot token can be replaced but not read. Source keys are set on the server.

## 7. Tools compared

| Option | Free edition | Problem for us |
|---|---|---|
| **[shadcn-admin-kit](https://github.com/marmelab/shadcn-admin-kit)** (MIT, 1.0.7) on ra-core 5.15, the engine of react-admin | Lists, filters, sorting, forms, export, access checks, translations, both themes. Released in October 2026 | Approval, history and audit screens are ours. The code is copied into our repository, so updates are manual. RTL must be tested in PR 2. **Chosen** |
| Own screens on the [shadcn-admin](https://github.com/satnaing/shadcn-admin) layout (MIT) | Layout only | Our choice in revision 2. With about 25 lists and forms in the new scope, it would mean writing the same table and filter code many times. **Fallback** |
| [React-admin](https://react-admin-ee.marmelab.com/) | Core is MIT | Same engine with Material design, which does not match ours. Roles, audit log and history are paid, from €145 a month |
| [Refine](https://github.com/refinedev/refine) (MIT) | Data hooks | Gives less ready-made interface. Last core release April 2026 |
| [Payload CMS](https://payloadcms.com/docs/versions/overview) (MIT) | Drafts, versions, live preview, Persian | Best content tool. But a second login, role model and database owner, and [three](https://github.com/payloadcms/payload/security/advisories/GHSA-v49j-62m6-pgrr) [critical](https://github.com/payloadcms/payload/security/advisories/GHSA-f7hx-52q9-hcrf) [flaws](https://github.com/payloadcms/payload/security/advisories/GHSA-97rh-rhh2-7vjv) in September 2026 |
| [Directus](https://directus.com/docs/licensing/open-innovation-grant) | Free under $5M revenue, with telemetry | Direct table access. Revision history limited |
| [Strapi](https://strapi.io/pricing-self-hosted) | Draft and publish | History and preview are paid, audit log is enterprise |
| Appsmith, ToolJet, Budibase | Yes | Audit is paid. Each had a critical flaw fixed recently. They write to the database directly, past our rules |
| [JSON Forms](https://jsonforms.io/docs/), [react-jsonschema-form](https://rjsf-team.github.io/react-jsonschema-form/docs/) | All | Good for unknown schemas. Ours are known |

**Why one admin:** prices need drafts, approval, history and restore anyway, and website content can use the same mechanism. **Strongest argument against:** Payload's page editor is better than what we will build. Reconsider it if the site grows a blog, with its own database.
