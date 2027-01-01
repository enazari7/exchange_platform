# Security requirements

## 1. Threats and controls

Controls match the value at risk. Money, sign-in, permissions and personal documents get the most.

| Threat | Controls | From PR |
|---|---|---|
| Web server taken over | It holds no secrets and has no database access. The API checks every request. Critical patches within 48 hours | 1 |
| Customer account stolen | Verified email required, second factor offered. Alerts on security changes. Whether real payouts require a second factor is decided before the pilot. New bank account waits before a payout | 2, 6 |
| Staff account stolen | Separate realm and address, required second factor, short sessions, network restriction. Passkeys before real personal data | 2, 16 |
| Dishonest or mistaken administrator | Narrow roles, fresh sign-in, claims, alerts to owners, history, audit copied off the server. Second approval ready to switch on. [Section 9](#9-one-person-operation) | 3 |
| Many prices accepted, only the good ones paid | [Exposure limits](WORKFLOWS.md#10-exposure-limits) checked in the same transaction | 7 |
| Bank takes money back after it was spent | Debt account, automatic stop of outgoing money, write-off only by an owner. [Rules](LEDGER.md#5-restriction-recovery-and-write-off) | 7, 10 |
| Employee gives themselves or a friend more rights | Nobody edits own rights, nobody gives more than they have, last owner protected, owners alerted. [Rules](PERMISSIONS.md#6-what-nobody-can-do) | 2, 3b |
| Employee acts as a customer | No "sign in as". Offers can only be accepted in the customer's own session, with evidence | 7b |
| Help with registration used to take over an account | Identity never counts as proof of the mailbox. Code tied to the customer's browser, required second factor, staff never see a link, no recovery by email. Postponed if Keycloak cannot do it safely. [Rules](NOTIFICATIONS.md#5-when-the-email-does-not-arrive) | 3b |
| Manual quote far from the market, for a friend | Distance and personal limit, reason, report per employee | 7b |
| Receiving account of a stranger assigned | Only accounts confirmed by an owner. Sum and account are checked by the server | 3, 7 |
| Payment split to avoid a limit | Every limit uses the total. Parts below a reporting threshold go to compliance | 7 |
| Video from a file, a deepfake, or a used recording | Random challenge that works once, staff checklist, low limits. **Not fully solved.** [What remains](KYC.md#what-it-proves-and-what-not) | 6b |
| Harmful video file | Converted in a container without network, database or keys | 6b |
| Hidden or changed profit | Fixed matching order, closed days cannot be edited, every match visible | 13b |
| Settings used to bypass rules | Schemas and hard limits in code. No SQL, scripts or web addresses. Settings cannot switch off claims, fresh sign-in or audit | 3 |
| Registered emails discovered, links stolen or guessed | Neutral answers, single-use expiring links, limits. [Section 8](#8-email-verification-and-recovery) | 2 |
| Harmful support link | Fixed link types, https only, no outside scripts | 8 |
| Secrets in the public repository | Scan before commit and in CI, sample data only, server details kept outside | 1 |
| Company bank account swapped | Fresh sign-in, reason, alert to all owners at once. Payment details already sent keep the old version | 3 |
| Wallet credited twice, also from two channels | One command service, request lock, unique ledger key | 4, 7 |
| Two requests spend the same money | Reservation under lock, database refuses a negative balance | 4 |
| Forged receipt | A receipt is never proof. Staff record what the bank shows. Each bank reference works once | 7 |
| Payment by another person | Verified accounts only. A name difference goes to compliance | 6, 7 |
| Price or level changed in the browser | The server calculates everything. The request carries only a quote number | 5, 7 |
| Partner prices leak | Separate address for own rates, no shared cache, channel linked to a level | 5, 12 |
| Customers trade against us between levels | Check before publishing: lowest sell above highest buy | 5 |
| Manipulated or stale price | Same-market second source, change limit, maximum age | 5 |
| Payout or crypto sent twice | Claim before sending that never expires, one active payout in the database, uncertain state | 10, 11 |
| Address swapped by malware on the staff computer | Compare address on the wallet device, the platform and the explorer. Test transfer for large amounts | Before pilot |
| Hostile upload | Content check, re-encoding, limits, no direct links | 6 |
| Identity documents or videos leaked | Never by Telegram or ordinary email. Encrypted per file, viewing by open case only, recorded and watermarked, automatic deletion | 6, 16 |
| Telegram account of a staff member stolen | Alerts carry no sensitive data. No action is possible in v1. [Conditions for later](RATES-AND-TELEGRAM.md#8-administrator-alerts) | 8 |
| Own server compromised | Firewall, SSH keys only, automatic security updates, no public database, encrypted backups elsewhere | 1 |
| Supply chain | Locked versions, scanning, images pinned by digest | 1 |

## 2. Roles

Owners build roles from permissions, without code. The full model, limits and protections: [PERMISSIONS.md](PERMISSIONS.md). Starting roles:

| Role | Can | Cannot |
|---|---|---|
| Owner | Roles, approval rules, payout limits, opening balances, debt write-off, second try after a wrong transfer, everything below | Change their own rights. Be the last one and leave |
| Administrator | Settings, prices, sources, commissions, company accounts, notifications, Automation Center, all request work | Change roles. Correct the ledger |
| Operations | Create requests for customers, manual quotes, review, payment instructions, settle, approve and send payouts | Change settings. Correct the ledger |
| Finance | Request work, treasury, suppliers, costs, corrections, recalls and recovery, bank check, reports, closing a day | Change settings |
| KYC reviewer | Decide identity and bank account cases, see documents and videos | See finance or settings |
| Content editor | Text, FAQ, announcements | Anything else |
| Auditor | Read everything except documents and videos | Change anything |

One person may hold several roles in a small team. What each action needs: [table](WORKFLOWS.md#8-who-may-do-what). If second approval is switched on, it counts **people**, not roles.

## 3. Secrets and files

- Secrets are files on the server, outside the repository, readable only by the service. Each environment has its own.
- File encryption keys are kept apart from the files and the database backup.
- The web app gets no secret. Logs and Telegram get no personal data.

## 4. First release rules

Synthetic data only. The ledger is real, the money is not, and every page says so. The test system needs a login before any page appears and is closed to search engines. A startup check refuses to run production settings with sandbox mode on. Test addresses only.

## 5. Pause

Any one authorised person can pause a pair, a service, the channel or everything. Resuming needs a fresh sign-in.

## 6. Servers

- Named person for updates to the operating system, Docker, PostgreSQL and Keycloak.
- Only ports 80 and 443 are public. Keycloak's console and all databases are private.
- Nightly encrypted backup to a second server. Restore test in PR 9, then every quarter.
- Uptime check from the second server, by Telegram and email.

## 7. Before real money

1. Outside security test of website, API and admin. Critical and high findings fixed and tested again.
2. Ledger reviewed by an accountant and an engineer.
3. Written rule for the company's external wallet: who holds access, limits, allowed addresses, daily check, lost device.
4. Runbooks: suspected theft, wrong payment, payment recalled by the bank, uncertain transfer, data leak, lost server, leaked token.
5. Threat model kept up to date with each critical pull request.

6. Repository private, after a scan of its whole history (D-20).
7. Written answer on two-person approval (D-12).

AI review does not replace points 1 and 2.

## 8. Email, verification and recovery

**Keycloak keeps the passwords, tokens and links. We write no token code.** An account can do nothing until its email is verified. The API checks this too. The only exception is an [assisted registration](NOTIFICATIONS.md#assisted-registration) with a required second factor.

| Flow | How |
|---|---|
| Registration | The customer enters an email on our page. The answer is always "check your email". A job then creates the account and asks Keycloak for one link that verifies the address **and** sets the password. A known address gets "you already have an account" instead |
| Send again | Same neutral answer, with a waiting time |
| Forgotten password | Keycloak's own flow. Same answer for known and unknown addresses |
| New email address | Recent sign-in required, link to the **new** address, notice to the old one. The old address works until the link is used |
| Notices | Password, second factor, email, bank account changed, account locked. [All events](NOTIFICATIONS.md#2-events-and-channels) |
| Email does not arrive | [Assisted registration](NOTIFICATIONS.md#5-when-the-email-does-not-arrive). The mailbox stays unverified |

**Why not Keycloak's own registration page:** it tells a visitor that an email is already registered. Its plain verification link can also be opened again until it expires. The combined link above works once ([source, 26.8.4](https://github.com/keycloak/keycloak/blob/26.8.4/services/src/main/java/org/keycloak/authentication/actiontoken/execactions/ExecuteActionsActionTokenHandler.java)).

- **Expiry, suggested:** 60 minutes for registration, 30 minutes for a reset.
- **Limits:** Keycloak has a waiting time between emails to one address. A limit per network address is added at the proxy or API in PR 2.
- **To prove in PR 2:** an older unused link stops working after a newer one was used. If Keycloak does not do this, the shorter expiry applies.
- **Second factor:** required for staff, offered to customers.
- **Sessions:** a password reset ends all others. Permissions are read at every request, so a change works at once.
- **Tests:** [list](TESTING.md#5-email-and-sessions).

### Sending with Resend

One simple route: both Keycloak and the API send through **SMTP** ([settings](https://resend.com/docs/send-with-smtp)). Changing the provider means changing four values. No Resend code is needed.

| Point | Finding, 2026-12-31 |
|---|---|
| Free plan | [100 emails a day, 3,000 a month, 3 domains](https://resend.com/docs/knowledge-base/account-quotas-and-limits), 10 requests a second. Paid from [$20 a month for 50,000](https://resend.com/pricing) |
| At the limit | The email is **refused, not queued**. We count our own sends and those of Keycloak, from its event log. Alert at 70 a day. From a set share on, only verification and recovery are sent, and notices wait. **If the limit is still reached, new registrations and recovery wait too.** Nothing on the free plan can prevent that |
| Commercial use | We found no rule against it on the free plan. The free plan [can change without notice](https://resend.com/legal/terms-of-service) |
| Our business | Currency exchange is not named as forbidden, but Resend may stop any business it finds ["high risk"](https://resend.com/legal/acceptable-use) and gives no approval in advance. **A second SMTP provider is prepared on paper**, Brevo or Amazon SES. A person changes four values. There is no automatic switch, and no account is opened without your approval |
| Bounces | Must stay under 4% |

- **Domain:** a sending subdomain with SPF and DKIM. DMARC starts at `p=none` and moves to `quarantine` after a check.
- **Open and click tracking stay off.** Tracking would rewrite the security links.
- Resend can see the emails, links included. Hence short expiry, a protected Resend account, and no bank details, amounts or documents in any email.
- **Texts:** English, Persian and Turkish. Administrators change logo, colours and wording. The link, its expiry and the security sentence are part of the template and cannot be removed.
- **Development and tests** use a local mail catcher. Nothing leaves the server.

## 9. One-person operation

The owner chose this for the first operating model (D-23). It is workable for a sandbox. These risks remain:

| Risk | What reduces it | What does not solve it |
|---|---|---|
| One person credits a wallet without money | Bank reference required, daily bank check, owner alert on corrections | Prevention. It is found afterwards |
| One person sends a payout to a false account, or sends twice outside the platform | Only verified accounts, waiting time for new ones, [attempt numbers and daily comparison](WORKFLOWS.md#payout-attempts), bank's own limits | The same person may have approved the account |
| A stolen staff session | Second factor, fresh sign-in, short sessions | Malware on that computer |
| One person creates a request, sets its price and settles it | Customer must accept, personal limits, report of such cases | Agreement between employee and customer |
| A typing mistake | Preview, change warnings, limits | Nobody else looks |
| An owner works alone | Audit copied off the server, monthly look by an outsider | The owner controls the server |

**Before real money:** counsel and the bank must say whether two people are required for some actions. We recommend switching it on for large payouts, company accounts and ledger corrections, and setting two-person approval in the bank itself, where the money really moves.
