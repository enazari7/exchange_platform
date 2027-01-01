# Customer notifications

Requirements are **confirmed** by the owner. Alerts for staff are in [RATES-AND-TELEGRAM.md](RATES-AND-TELEGRAM.md#8-administrator-alerts).

## 1. Who sends what

| Kind | Sent by | Example |
|---|---|---|
| Verification and recovery links | Keycloak | Confirm your email |
| Everything else | The platform, through its outbox | Your wallet was credited |

Both use the same SMTP account, first provider Resend ([settings and limits](SECURITY.md#sending-with-resend)). Another provider is a change of four values.

## 2. Events and channels

Administrators set for each event: channels on or off, customer levels, and the text in each language.

| Group | Events | Can be switched off? |
|---|---|---|
| **Security** | Email verification, recovery, password or second factor changed, email changed, new bank account, account locked, **email confirmed by staff** | **No.** Always by email. The text can be changed, the security sentence and link cannot |
| **Money out** | Withdrawal requested, sent, returned. Crypto sent | Site notice always. Email can only be switched off together with a second channel |
| Requests | Offer ready, payment details sent or **changed**, reminder before the deadline, deadline passed, money received, something is missing, completed, refused | Yes, except "payment details changed" |
| Verification | Submitted, correction needed, approved, refused, document expires | Yes, except "correction needed" |
| Information | New service, holiday hours | Yes. Only to customers who agreed |

**Channels:** email and site notices in the first release. A customer Telegram bot is a third column that stays grey until the bot exists.

- **Language** comes from the customer's choice. If a text is missing in that language, English is sent and the editor shows a warning.
- **Customer level** can limit an event, for example "offer ready" by email for Gold only. Security events ignore the level.
- An event without an active channel is refused when publishing, if it needs an answer from the customer.
- **Never in an email:** amounts with names, bank details, documents, prices of a partner. The email says "there is news about PX-2060" and links to the sign-in.

## 3. Texts

Subject and body per language, fields inserted with buttons, preview with sample data, test to your own address. Same [safe templates](ADMIN-CONFIGURATION.md#5-templates), versions and history as all settings. Publishing checks that required fields and the security sentence are there.

## 4. Delivery history

| Shown | Meaning |
|---|---|
| Waiting | In our queue, with the reason: allowance reached, paused, next try at … |
| **Accepted by the provider** | It took the message. This is **not** proof that it arrived |
| Refused | With words: "this address does not exist", "mailbox full", "our allowance is used up", "our sign-in to the provider failed" |
| Came back | Reported later by the provider. Needs its message reports (PR 14). Until then the history says "accepted", never "delivered" |
| Uncertain | Connection lost. See below |

**Retries:** temporary refusals up to five times with growing pauses. Permanent ones never. An uncertain notice is sent once more. Staff can send again with permission, at most a set number of times. **A security link is never sent again as it was. A new one is made,** and the old one ends with it where Keycloak supports this ([open test](SECURITY.md#8-email-verification-and-recovery)).

**Allowance:** the page counts all emails today and this month, including Keycloak's, against the plan. Warning at a set share. Then information waits first, then requests, and sign-in emails keep a reserve.

## 5. Confirming an email by hand

For customers who own an address but do not get our email, for example because their provider blocks it.

**What it does:** it records that staff checked the ownership. **What it does not do:** it does not create a password, show a link to staff, or let staff into the account.

| Step | Who | Detail |
|---|---|---|
| 1 | Customer | On their own device chooses "I did not get the email". The page shows a short code and waits. The code belongs to this browser only and ends after a set time, for example 30 minutes |
| 2 | Customer | Tells staff the code and proves ownership |
| 3 | Employee with the permission | Chooses the method, adds the evidence and a reason, fresh sign-in |
| 4 | System | Saves method, employee, time, reason. Alerts the owners. Notice to the address and on the site |
| 5 | **The same browser** of the customer | Sets a password and a **required second factor** |

| Accepted evidence, a setting | Not accepted |
|---|---|
| A message **from** that address to our support address with the code, where the mail checks (SPF, DKIM, DMARC) pass | A screenshot |
| In the office with an identity document, for a customer whose verification is already approved | "I know this customer" |
| | A call or chat alone |

**Afterwards:**

- The address is marked "confirmed by staff", not "confirmed by link".
- **Password recovery by email stays off** for it until a link to that mailbox has worked once. Recovery then goes through staff with a new identity check.
- First withdrawal only after the waiting time for new accounts.
- An employee cannot do this for their own or a colleague's customer account. Each use appears in the staff activity report.
- An address already used by another account is refused.

**To prove in PR 3b:** how the customer's browser sets its first password in Keycloak without an email and without the password passing through our code. Keycloak's [admin interface](https://www.keycloak.org/docs-api/latest/rest-api/index.html) sends such links only by email. A small Keycloak extension is the likely answer. If no clean way is found, the button is not built, and the customer registers with another address.

## 6. When it is built

| PR | Part |
|---|---|
| 2 | Verification, recovery and security emails, fixed texts |
| 3b | Confirming by hand |
| 8 | Event table, texts, languages, site notices, history, retries, allowance |
| 14 | Provider reports about returned emails |
| Later | Customer Telegram bot |
