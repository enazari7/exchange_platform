# Security requirements

## 1. Threats and controls

Controls match the value at risk. Money, sign-in, permissions and personal documents get the most.

| Threat | Controls | From PR |
|---|---|---|
| Web server taken over | It holds no secrets and has no database access. The API checks every request. Critical patches within 48 hours | 1 |
| Customer account stolen | Verified email, optional second factor, **required** before real money. Alerts on security changes. New bank account waits before a payout | 2, 6 |
| Staff account stolen | Separate realm and address, required second factor, short sessions, network restriction. Passkeys before real personal data | 2, 16 |
| Dishonest or mistaken administrator | Second person above a limit, never your own work, history, audit copied off the server | 3 |
| Settings used to bypass rules | Schemas and hard limits in code. No SQL, scripts or web addresses. Settings cannot switch off approval or audit | 3 |
| Company bank account swapped | Second person, alert to all owners, and the customer's payment page shows only the version that was approved | 3 |
| Wallet credited twice, also from two channels | One command service, request lock, unique ledger key | 4, 7 |
| Two requests spend the same money | Reservation under lock, database refuses a negative balance | 4 |
| Forged receipt | A receipt is never proof. Staff record what the bank shows. Each bank reference works once | 7 |
| Payment by another person | Verified accounts only. A name difference goes to compliance | 6, 7 |
| Price or level changed in the browser | The server calculates everything. The request carries only a quote number | 5, 7 |
| Partner prices leak | Separate address for own rates, no shared cache, channel linked to a level | 5, 12 |
| Customers trade against us between levels | Check before publishing: lowest sell above highest buy | 5 |
| Manipulated or stale price | Same-market second source, change limit, maximum age | 5 |
| Payout or crypto sent twice | Claim before sending, uncertain state, second person | 10, 11 |
| Address swapped by malware on the staff computer | Compare address on the wallet device, the platform and the explorer. Test transfer for large amounts | Before pilot |
| Hostile upload | Content check, re-encoding, limits, no direct links | 6 |
| Identity documents leaked | Encrypted per file, viewing by open case only, recorded and watermarked, automatic deletion | 6, 16 |
| Telegram account of a staff member stolen | Alerts carry no sensitive data. No action is possible in v1. [Conditions for later](RATES-AND-TELEGRAM.md#8-administrator-alerts) | 8 |
| Own server compromised | Firewall, SSH keys only, automatic security updates, no public database, encrypted backups elsewhere | 1 |
| Supply chain | Locked versions, scanning, images pinned by digest | 1 |

## 2. Roles

| Role | Can | Cannot |
|---|---|---|
| Owner | Roles, approval limits, everything an approver can | Approve own change |
| Administrator | Draft and approve settings, prices, company accounts | Change roles. Approve own change |
| Operations | Review requests, send payment details, settle below the limit, claim and send payouts | Approve a payout they send |
| Finance | Approve above the limit, approve payouts, corrections, bank check, reports | Send payouts |
| KYC reviewer | Decide identity and bank account cases, see documents | See finance or settings |
| Content editor | Text, FAQ, announcements | Anything else |
| Auditor | Read everything except documents | Change anything |

One person may hold several roles in a small team. The rule "not your own" applies to the **person**, not the role. Who needs a second person: [table](WORKFLOWS.md#8-who-may-do-what).

## 3. Secrets and files

- Secrets are files on the server, outside the repository, readable only by the service. Each environment has its own.
- File encryption keys are kept apart from the files and the database backup.
- The web app gets no secret. Logs and Telegram get no personal data.

## 4. First release rules

Synthetic data only. The ledger is real, the money is not, and every page says so. The test system needs a login before any page appears and is closed to search engines. A startup check refuses to run production settings with sandbox mode on. Test addresses only.

## 5. Pause

Any one authorised person can pause a pair, a service, the channel or everything. Resuming needs two.

## 6. Servers

- Named person for updates to the operating system, Docker, PostgreSQL and Keycloak.
- Only ports 80 and 443 are public. Keycloak's console and all databases are private.
- Nightly encrypted backup to a second server. Restore test in PR 9, then every quarter.
- Uptime check from the second server, by Telegram and email.

## 7. Before real money

1. Outside security test of website, API and admin. Critical and high findings fixed and tested again.
2. Ledger reviewed by an accountant and an engineer.
3. Written rule for the company's external wallet: who holds access, second approval, limits, allowed addresses, daily check, lost device.
4. Runbooks: suspected theft, wrong payment, payment recalled by the bank, uncertain transfer, data leak, lost server, leaked token.
5. Threat model kept up to date with each critical pull request.

AI review does not replace points 1 and 2.
