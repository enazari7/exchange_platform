# Administrator configuration

Goal: a normal, non-technical administrator runs the platform through forms, with previews and safe limits. The goal is **confirmed**. The mechanism is proposed (D-16).

## 1. One mechanism for everything

Every setting is a **configuration revision**: a versioned document of a known type, checked by a schema.

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> draft: edit, preview
  draft --> published: low risk, one person
  draft --> waiting: high risk
  waiting --> published: second person approves
  waiting --> draft: sent back
  published --> replaced: newer version published
  replaced --> draft: restored as a new draft
```

- A published version never changes. Restoring an old one creates a new draft, which follows the same approval.
- The same schema checks the form, the API and any import.
- Quotes, posts and KYC cases store the version they used.
- Publishing and its audit record happen in one transaction. The change takes effect within seconds, with no redeployment.
- Two people editing the same draft: the second save is refused and shows what changed.

## 2. Who can change what

| Risk | Settings | To publish |
|---|---|---|
| Low | Website text, FAQ, service descriptions, banners, translations, alert recipients for non-critical events | One person with that permission, after preview |
| High | Currencies, pairs, sources, margins, fees, limits, decimals, manual rates, channels, schedules, post templates, payment instructions, KYC rules, retention, critical alert recipients, branding, customer message templates | A second person |
| Owner | Staff roles, approval rules | The owner, with fresh sign-in |
| Emergency | Pause a pair, service or channel | **Any one** authorised person, at once. Resuming needs two |

Permissions exist **before** any setting can be changed. In the first release, sign-in, roles and approvals are finished before the rate and channel screens ([DELIVERY-PLAN.md](DELIVERY-PLAN.md#3-day-by-day)). There is no "approve my own change" switch, even in the sandbox. The demo uses two test staff accounts.

## 3. Screens

| Area | Controls | Release |
|---|---|---|
| Currencies and rates | Active switch, source lists, percent and fixed adjustments, fee, minimum, maximum, decimals, live calculation of the result | 1 |
| Alerts | Recipient, categories, severity, test button, delivery history | 1 |
| Channel posts | Channel, language, times, time zone, pairs, template, preview, publish now, pause, history | 1 |
| KYC | Rules per country and level, reasons, queue | 1 basic, 6 full |
| Requests | Queue, claim, approve, record, investigate | 1 |
| Website content | Home text, FAQ, banners per language, with preview | 1 basic, 6 full |
| Payment instructions | Bank details and reference format per currency | 4 |
| Customer messages | Templates for email per language | 6 |
| Roles | Choose from fixed permission groups. Custom roles later | 1 fixed, 6 custom |
| Languages | Override translated texts, show missing ones | 6 |
| Branding | Logo, accent choices that pass contrast checks, contact details | 6 |
| Reports | Filters, columns, CSV export with formula protection | 6 |
| Import and export | Configuration file without secrets. Import creates a draft and shows differences | 6 |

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
| **Own admin with [shadcn-admin](https://github.com/satnaing/shadcn-admin) layout** (MIT, RTL, light and dark), React Hook Form and Zod | All | We build the screens. **Chosen** |
| [Refine](https://github.com/refinedev/refine) (MIT) | Data hooks | Little help with approvals. Last core release April 2026 |
| [React-admin](https://react-admin-ee.marmelab.com/) | Core is MIT | Roles, audit log and history are in the paid edition, from €145 a month |
| [Payload CMS](https://payloadcms.com/docs/versions/overview) (MIT) | Drafts, versions, live preview, Persian | Best content tool. But a second login, role model and database owner, and [three](https://github.com/payloadcms/payload/security/advisories/GHSA-v49j-62m6-pgrr) [critical](https://github.com/payloadcms/payload/security/advisories/GHSA-f7hx-52q9-hcrf) [flaws](https://github.com/payloadcms/payload/security/advisories/GHSA-97rh-rhh2-7vjv) in September 2026 |
| [Directus](https://directus.com/docs/licensing/open-innovation-grant) | Free under $5M revenue, with telemetry | Direct table access. Revision history limited |
| [Strapi](https://strapi.io/pricing-self-hosted) | Draft and publish | History and preview are paid, audit log is enterprise |
| Appsmith, ToolJet, Budibase | Yes | Audit is paid. Each had a critical flaw fixed recently. They write to the database directly, past our rules |
| [JSON Forms](https://jsonforms.io/docs/), [react-jsonschema-form](https://rjsf-team.github.io/react-jsonschema-form/docs/) | All | Good for unknown schemas. Ours are known |

**Why one admin:** rates need drafts, approval, history and restore anyway, and website content can use the same mechanism. **Strongest argument against:** Payload's page editor is better than what we will build. Reconsider it if the site grows a blog, with its own database.
