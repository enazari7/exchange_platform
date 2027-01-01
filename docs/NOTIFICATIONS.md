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
| **Security** | Email verification, recovery, password or second factor changed, email changed, new bank account, account locked, **account opened with help from staff** | **No.** Always by email. The text can be changed, the security sentence and link cannot |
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

## 5. When the email does not arrive

Two different things that are never mixed:

| | Assisted registration | Verified mailbox |
|---|---|---|
| Says | Staff know **who** the person is and helped to open the account | The person controls **this mailbox** |
| Proof | Identity document in the office, or an approved identity check | See the next table |
| Email for recovery and sign-in links | **Off** | On, once a link has worked |
| Shown as | "Email not verified" | "Verified", with the method |

**An identity document proves the person, not the mailbox.** It never makes an address "verified". Nor does a screenshot, a call, a chat, or "I know this customer".

| Proof for a mailbox | Result |
|---|---|
| The link we sent was opened, or its code entered | Verified. Recovery on |
| A message **from** that address reached our support address, with the one-time code of this customer, and the sender checks (SPF or DKIM, aligned under DMARC) passed | Verified "by received message", recorded by an employee with evidence and reason. **Recovery stays off,** and Keycloak keeps the address as unverified, until a link we sent has worked once |
| Anything else | Not verified |

### Assisted registration

| Step | Who | Detail |
|---|---|---|
| 1 | Customer | On their own device chooses "I did not get the email". The page shows a code that belongs to this browser only and ends after a set time, for example 30 minutes |
| 2 | Employee with the permission | Checks the identity, enters the code, adds method, evidence and reason. Fresh sign-in |
| 3 | **The same browser** | The customer sets a password and a **required second factor**, on Keycloak's own page. No password or link is ever shown to staff |
| 4 | System | Saves method, employee, time, reason. Alerts the owners |

- The customer signs in with a customer number, not with the unverified address. The address is only noted. It does not block its real owner, who can register with it at any time.
- **The second factor cannot be switched off** while the mailbox is not verified.
- Security notices appear on the site only. The customer is told so, and is asked to verify an address.
- Lost password or second factor: only through staff, with a new identity check, a waiting time and an alert to the owners. Never by email.
- First withdrawal only after the waiting time for new accounts. Lower limits can be set.
- An employee cannot do this for their own or a colleague's account. Each use is in the staff activity report.

### First a proof, then the feature

PR 3b starts with a short test against a real Keycloak. **All** of these must work with its documented functions:

1. The password and second factor are set on Keycloak's own page, in the browser that holds the code.
2. Neither staff nor our code can see or use a password or a link.
3. The step works once, and not in another browser.
4. The address stays unverified in Keycloak, and recovery by email is refused.
5. The account cannot be used without the second factor.

**If one of them fails, assisted registration is postponed.** We build no workaround around sign-in. PR 3b is then finished without it, and the customer registers with another address. Nothing else depends on it.

## 6. When it is built

| PR | Part |
|---|---|
| 2 | Verification, recovery and security emails, fixed texts |
| 3b | Assisted registration, if [the proof](#5-when-the-email-does-not-arrive) succeeds |
| 8 | Event table, texts, languages, site notices, history, retries, allowance |
| 14 | Provider reports about returned emails |
| Later | Customer Telegram bot |
