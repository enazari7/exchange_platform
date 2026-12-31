# KYC, customer bank accounts and provider research

Manual review is **confirmed** as the starting point. An automated provider is optional and later. Mechanisms here are proposed. No real identity data is processed before gate G3.

## 1. Customer journey

1. Choose country of residence. If the country is not open, stop here and collect nothing more.
2. Enter identity details.
3. Upload what the published rule set asks for.
4. Wait for review. The page shows the position in the process, not a promise of time.
5. Result: approved, needs correction with a reason, or rejected with a reason where the law allows it.

```mermaid
stateDiagram-v2
  [*] --> not_started
  not_started --> pending: submitted
  pending --> in_review: reviewer claims it
  in_review --> approved
  in_review --> needs_correction: reason sent
  needs_correction --> pending: resubmitted
  in_review --> rejected
  approved --> restricted: risk or expiry
  restricted --> in_review: re-check
```

**Sanctions screening before PR 16:** the reviewer checks by hand and records result, list, date and evidence. Without that record a case cannot be approved. Until gate G3 this is done with invented people only. PR 16 adds automatic screening.

## 2. Customer bank accounts

An account is its own record with its own check. Approving a person does not approve their accounts, and changing an account does not reopen the identity check.

| Topic | Rule |
|---|---|
| Number | Several per customer |
| Fields | Set by the administrator per country: bank, holder, currency, account number, card number, IBAN, local identifiers, proof of ownership. IBAN and card check digits are tested |
| Status | Waiting, approved, needs correction, rejected, disabled |
| Owner | The holder's name must match the verified customer. A difference blocks the account and goes to a compliance reviewer |
| Use | Only approved accounts can fund a purchase or receive a withdrawal |
| Changes | An approved account cannot be edited. The customer adds a new one. A new account waits a set time, suggested 24 hours, before its first withdrawal |
| Display | Only the last digits, except on the review and payout screens |

## 3. What the administrator configures

Per country and per level, in forms:

- Fields: name, date of birth, document number, address and others.
- Documents: identity document, selfie, selfie with a handwritten note, proof of address. Each is required, optional or off.
- The text of the handwritten note. The system adds a one-time code and the date.
- Limits per level: per request, per day and per month.
- Correction and rejection reasons and instructions, in three languages.
- Document expiry reminders and retention periods.
- Whether approval at this level needs one reviewer or two. One is the default.

Changes follow the approval rules in [ADMIN-CONFIGURATION.md](ADMIN-CONFIGURATION.md). A case keeps the rule version it started with. Asking for fewer checks needs a fresh sign-in and a reason, and alerts the owners.

## 4. Reviewer screen

- Documents beside the details the customer typed, with a "matches", "unclear" or "does not match" choice for each field.
- Earlier submissions and decisions.
- A checklist: security features, signs of editing, photo replacement, photo of a screen, machine-readable zone check digits, note code and date.
- A sanctions and politically exposed person check must be recorded before approval. **No check, no approval.**
- One reviewer works on a case at a time. Reviewers cannot choose their own cases, or review people they know.
- A second reviewer for high limits, doubts and a random sample.

## 5. Document safety

| Step | Rule |
|---|---|
| Upload | JPEG, PNG or WebP. Type checked from the content. Size and pixel limits. PDF is added after malware scanning exists |
| Process | Image is decoded and re-encoded with sharp, and its metadata removed |
| Store | Encrypted per file, random name, on an encrypted private volume. Never in git, the database, a public folder or a log |
| View | Only through the API, for a reviewer with that case open. Watermarked, no caching, every view recorded |
| Original | Kept encrypted for evidence. Not shown to reviewers |
| Telegram | "New case KY-0877" and nothing more |
| Delete | Automatic after the retention period. Backups expire on their own schedule, which is documented |

Retention depends on the market (D-6). FATF's guidance is [at least five years](https://www.fatf-gafi.org/content/dam/fatf-gafi/guidance/Guidance-Financial-Inclusion%20-Anti-Money-Laundering-Terrorist-Financing-Measures.pdf) after the relationship ends. The privacy basis must be settled before any real document is collected.

## 6. How strong is manual review?

Weaker than it looks, and the limits should reflect that.

- The EBA's [remote onboarding guidelines](https://www.eba.europa.eu/sites/default/files/document_library/Publications/Guidelines/2022/EBA-GL-2022-15%20GL%20on%20remote%20customer%20onboarding/1043884/Guidelines%20on%20the%20use%20of%20Remote%20Customer%20Onboarding%20Solutions.pdf) expect liveness detection when nobody watches the capture. Uploaded photos have none.
- We found no standard that endorses a selfie with a handwritten note. It is a weak sign that the photo is recent.
- FinCEN [reports AI-altered identity documents](https://www.fincen.gov/system/files/shared/FinCEN-Alert-DeepFakes-Alert508FINAL.pdf) used to open accounts.

So: low limits for manually verified customers, a short live video call for higher ones, and counsel must confirm that manual review is acceptable in the first market.

## 7. Iranian providers

Prices are per check. Conversion uses about 296,000 toman to the dollar ([S](https://ditoman.com/usd-price.en.html), 31 December 2026) and changes quickly.

| Provider | ID and name | Phone ownership | Bank card match | Document reading | Face or liveness | Fixed cost |
|---|---|---|---|---|---|---|
| [Jibit](https://jibit.ir/pricing/) **V** | 4,500 toman ($0.015) | 1,200 ($0.004) | 2,000 ($0.007) | 3,000 ($0.010) | 18,000 to 20,000 ($0.06 to $0.07) | 1,000,000 a month (about $3.40) plus 10% tax |
| [U-ID](https://u-id.net/api/) **V** (services, not prices) | Yes | Yes | Yes | Yes (S) | Selfie video with liveness | Quote only. Sandbox offered |
| [Finnotech](https://finnotech.ir/pricing) | Yes (S) | Yes | U | U | Face match (S) | Prices not readable |
| [Ehraz.io](https://ehraz.io/pricing) | 5,700 ($0.019) | 1,600 | 2,900 to 3,000 | 5,000 | None listed | Activation fee and yearly renewal |
| [Ehrazino](https://ehrazino.com/api/pricing/) | 6,200 | 1,400 | 3,100 | 4,100 | 30,300 to 34,400 ($0.10 to $0.12) | 1,000,000 minimum top-up |
| [Gereh](https://gereh.net/inquiry) | 6,950 | 1,430 | 1,150 | 1,990 | 3,900 | None |
| [Farashenasa](https://api.ivira.ai/partai/farashenasa/%d8%a7%d8%ad%d8%b1%d8%a7%d8%b2-%d9%87%d9%88%db%8c%d8%aa/) | | | | | 25,000 ($0.084) | None |
| [Zibal](https://zibal.ir/blog/identity-inquiry-services-price-update-1405/) | 8,000 | 1,550 | 3,500 | 3,200 | | Service announced to end around 6 September 2026 |
| [Zohal](https://zohal.io/api/authentication), [Vandar](https://docs.vandar.io/) | Yes | Yes | Yes | Zohal yes | Zohal yes | No price page found |

**They are cheap. Price is not the obstacle.**

- **Sanctions.** Finnotech's ownership is reported in two conflicting ways, and both lead to a sanctioned parent: [Ayandeh Bank](https://sanctionssearch.ofac.treas.gov/Details.aspx?id=25757) or FANAP. **Exclude it.** The Shahin service belongs to an operator [designated in 2024](https://home.treasury.gov/news/press-releases/jy2095). **Exclude it.** We found no designation for Jibit, U-ID, Zibal or Vandar, which is not a clearance. Since August 2026 Iran's [technology sector](https://www.federalregister.gov/documents/2026/08/27/2026-17487/publication-of-a-determination-issued-pursuant-to-executive-order-13902) as a whole is sanctionable.
- **Contracting.** Jibit asks for [Iranian company registration papers](https://jibit.ir/identicator/). Finnotech serves [legal entities only](https://finnotech.ir/FAQ). Zohal requires [licences under Iranian law](https://zohal.io/terms). No page says a foreign company can sign.
- **Purpose.** They check people in Iranian registries. If we do not serve residents of Iran (D-7), they add little. If counsel allows it, they also match bank cards and accounts to people, which would speed up section 2. A match may itself be a reason to escalate.
- **International duty.** A national ID match does not cover sanctions screening, proof of address or foreign documents.
- **Reliability.** They share the same state sources, and a sector-wide [failure](https://peivast.com/p/248655) was reported in November 2025. We found no published retention period for face data.

**Recommendation (D-17):** do not contract any of them now. If counsel clears an Iran-facing service, look first at **Jibit** (clearest prices) and **U-ID** (liveness, sandbox), after checking their ownership.

## 8. Other low-cost options

| Option | Price | Note |
|---|---|---|
| **[Didit](https://didit.me/pricing/)** **V** | $0.33 a full check with liveness, $0.20 for sanctions screening. $10 monthly credit, about 30 checks. No minimum | **First choice** for a later integration |
| [Veriff](https://www.veriff.com/plans/self-serve) | $0.80 to $1.89, minimum $49 to $209 a month | |
| [Sumsub](https://sumsub.com/pricing/) | $1.35 to $1.85, minimum $149 to $299 a month | Not needed now |
| Türkiye population registry | | Free public service [reported closed](https://signlogger.com/en/makaleler/disabling-turkish-id-verification-in-captive-portals) on 30 September 2025 (S) |

**Strongest argument against staying manual:** at $0.33, an automated check may cost less than the reviewer's time and catches fakes that people miss. If the first market allows it, use Didit as a second opinion as soon as real customers arrive. The human still decides.

## 9. Integration boundary

One interface: submit a case, receive a result, keep an evidence reference. A provider result is advice. A missing or failed result never approves anyone.
