# KYC, customer bank accounts and provider research

Manual review is **confirmed** as the starting point. An automated provider is optional and later. Mechanisms here are proposed. No real identity data is processed before gate G3.

## 1. Customer journey

1. Choose country of residence. If the country is not open, stop here and collect nothing more.
2. Enter identity details.
3. Upload what the published rule set asks for, and [record a short video](#10-video-verification-in-the-browser) if it is required.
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
- Documents: identity document **front** and **back**, selfie, proof of address, [video](#10-video-verification-in-the-browser). Each is required, optional or off, by **country, customer level and risk**. The strictest matching rule wins.
- A selfie with a handwritten note stays possible, off by default. The video replaces it.
- Limits per level: per request, per day and per month.
- Correction and rejection reasons and instructions, in three languages.
- Document expiry reminders and retention periods.
- Whether approval at this level needs one reviewer or two. One is the default.

Changes follow the approval rules in [ADMIN-CONFIGURATION.md](ADMIN-CONFIGURATION.md). A case keeps the rule version it started with. Asking for fewer checks needs a fresh sign-in and a reason, and alerts the owners.

## 4. Reviewer screen

- Documents beside the details the customer typed, with a "matches", "unclear" or "does not match" choice for each field.
- Earlier submissions and decisions.
- A checklist: security features, signs of editing, photo replacement, photo of a screen, machine-readable zone check digits. For a video: [its own list](#staff-review).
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

- A recorded video with a random text is better than a photo, but [not a certified liveness check](#what-it-proves-and-what-not) either.

So: low limits for manually verified customers, a live video call for higher ones, and counsel must confirm that manual review is acceptable in the first market.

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

## 10. Video verification in the browser

**Confirmed** by the owner for the first release, without paid face recognition. Real recordings wait for gate G3. Built in PR 6b.

### For the customer

| Step | On screen |
|---|---|
| 1 | Front and back of the document, as the country's rule asks |
| 2 | What will happen, how long it takes, who sees the video, when it is deleted. Consent |
| 3 | The browser asks for camera and microphone. If refused: how to allow it, per browser |
| 4 | A random text in large letters, for example: *"I am opening an account at PhoenixExchange. My number is 4 8 1 9. Now turn your head to the left."* |
| 5 | Countdown 3, 2, 1. Recording with remaining time. It stops by itself |
| 6 | Preview. "Record again" or "Send" |
| 7 | Sent. Uploading shows progress and continues after a short loss of connection |

English, Persian (right to left, Persian digits) and Turkish.

### The challenge

- Made by the **server** from approved sentences, random digits and a random movement. The browser cannot choose it.
- Valid **once**, for one case, one sign-in and a limited time. Recording again after it expired gives a new one.
- The recording must arrive before it expires. A used, expired or foreign challenge is refused.
- Staff see the expected text beside the video.

| Setting, per country and level | Example |
|---|---|
| Sentences and movements, per language | 5 sentences, 4 movements |
| Length of the video | 8 to 25 seconds |
| Largest file | 40 MB |
| Time to use a challenge | 5 minutes |
| Recordings before sending | 5 |
| Submissions a day, then staff help | 3 |

### Recording

| Part | Choice | Why |
|---|---|---|
| Camera and recording | The browser's own [getUserMedia](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia) and MediaRecorder. **No library** | Available everywhere since [April 2021](https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder/isTypeSupported_static). HTTPS only |
| Format | The page asks the browser what it can record | iPhone records [MP4 since iOS 14.3](https://webkit.org/blog/11353/mediarecorder-api/) and [WebM since Safari 18.4](https://webkit.org/blog/16574/webkit-features-in-safari-18-4/). Chrome on Android records WebM |
| Size | 640 × 480, limited bit rate | 25 seconds are then about 3 to 5 MB (estimate) |
| On the server | **FFmpeg**, called directly | Turns every recording into one format, corrects length and rotation, removes metadata |

**FFmpeg is a target for attacks**: harmful files and [many security fixes](https://ffmpeg.org/security.html). So it runs in its own container without network, database or keys, as a normal user, with limits for time, memory, size and length, and with only the needed formats allowed. Security updates follow the same 48-hour rule. The raw file is never played to staff.

**Licence:** FFmpeg is [LGPL, with parts under GPL](https://ffmpeg.org/legal.html). We run it as a separate program on our server and do not distribute it. The result is WebM with VP8 and Opus, which avoids creating H.264. Counsel confirms licence and patents before G3.

| Library looked at | Facts, 2027-01-01 | Result |
|---|---|---|
| [RecordRTC](https://github.com/muaz-khan/RecordRTC) | MIT, last release March 2021 | Not maintained |
| [react-media-recorder](https://github.com/giridharangm/react-media-recorder) | MIT, August 2025 | A thin layer over the browser function. Not needed |
| [@uppy/webcam](https://uppy.io/docs/webcam/) | MIT, December 2026 | Good, but brings a whole upload system and its own look. **Fallback** |
| [extendable-media-recorder](https://github.com/chrisguttandin/extendable-media-recorder) | MIT, August 2026 | For special audio formats. Not needed |
| [Mediabunny](https://mediabunny.dev/) | MPL-2.0, December 2026 | Could convert in the browser. Kept in mind if uploads are too large |
| fluent-ffmpeg | MIT, marked "no longer supported" | Refused |
| ffmpeg-static | GPL-3.0 | Refused. The system package gets security updates |

### When recording does not work

1. Opened inside another app, such as Telegram or Instagram: "Open in Safari or Chrome".
2. The browser cannot record: the phone's own camera app, through a file field. The same challenge and limits apply.
3. No camera, a disability, or three failed tries: **assisted verification**. The customer chooses a time for a live call or comes to the office. Staff note method, date, challenge and checklist. A second person checks it if the rule says so. Which call tool may be used is part of gate G3.

**Never** by Telegram, WhatsApp or ordinary email. If a customer sends documents there, staff answer with the link to the secure page, delete the message and note that it happened.

### Staff review

Documents, video with slow motion and single frames, expected text, details from the form, earlier tries. Then a list, each with "yes", "no" or "unclear":

- The spoken text and digits match. The movement matches.
- The face matches the document, in the reviewer's opinion.
- Lips and sound fit together. No cuts, no edges around the face, no screen or paper in front of the camera.
- One person, alone, not reading from someone else, no sign of pressure.
- Document front and back belong together.

One "no" blocks approval. "Unclear" means another video, a live call, or a second reviewer.

### What it proves and what not

It shows that someone who looks like the document read a fresh text in front of a camera. It makes old recordings and simple photos useless.

**It is not a certified liveness check.** It does not reliably stop a live deepfake, a video fed into the browser by software, a very similar person, or someone acting under pressure. Nothing here was tested against the standard for such attacks, ISO/IEC 30107-3. Limits for these customers stay low, and a live call or a certified provider is the next step.

### Storage and privacy

- Same [rules as documents](#5-document-safety): encrypted per file, private volume, no direct link. Played through the API in short parts, only for a reviewer with the open case, with the viewer's name over the picture. No download button. Every view is recorded.
- A screen recording by a dishonest reviewer cannot be prevented. The name on the picture and the record discourage it.
- **No face templates, no automatic comparison, no voice analysis.** People look.
- Retries that were not sent never leave the phone. The raw upload is deleted after conversion, at most 24 hours later. It is not kept as an original.
- The video has its **own retention period**, which can be shorter than for documents. Deletion is automatic and recorded, and covers backups on their schedule.
- Some countries treat face and voice recordings as specially protected. Consent, purpose and period are settled in D-6 before G3.
