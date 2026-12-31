# Security requirements

## 1. Threats and controls

| Threat | Controls | From phase |
|---|---|---|
| Web server taken over | It holds no secrets and has no database access. The API checks every request. Critical patches within 48 hours | 1 |
| Customer account stolen | Verified email, optional second factor in Phase 1, **required** before real money. Alerts on security changes | 1 |
| Staff account stolen | Separate realm and address, required second factor, short sessions, network restriction. Passkeys before real personal data | 1 |
| Dishonest or mistaken administrator | Second approval, fixed roles, history, audit copied off the server | 1 |
| Configuration used to bypass rules | Schemas and hard limits in code. No SQL, scripts or web addresses. Settings cannot switch off approval or audit | 1 |
| Request changed after approval | Locked fields and stored fingerprint | 1 |
| Crypto sent twice | Claim before sending, uncertain state, second person | 1 |
| Address swapped by malware on the operator's computer | Compare address on the wallet device, the platform and the explorer. Test transfer for large amounts | 9 |
| Hostile upload | Content check, re-encoding, limits, no direct links | 1 |
| Identity documents leaked | Encrypted per file, viewing by open case only, recorded and watermarked, automatic deletion | 1 |
| Manipulated or stale price | Second source, change limit, maximum age, quote expiry | 1 |
| Double posting in the ledger | Database rules, unique keys, parallel tests | 3 |
| Forged payment proof | Only a matched bank line counts. A screenshot never does | 4 |
| Own server compromised | Firewall, SSH keys only, automatic security updates, no public database, encrypted backups elsewhere | 1 |
| Supply chain | Locked versions, scanning, images pinned by digest | 1 |

## 2. Roles

| Role | Can | Cannot |
|---|---|---|
| Owner | Roles, approval rules, everything an approver can | Approve own change |
| Administrator | Draft and approve settings | Change roles. Approve own change |
| Operations | Confirm, claim and send requests | Approve the same request, or close one they sent |
| Finance | Approve requests, close, reconcile | Send |
| KYC reviewer | Decide cases, see documents | See finance or settings |
| Content editor | Text, FAQ, banners | Anything else |
| Auditor | Read everything except documents | Change anything |

One person may hold several roles in a small team. The rule "not your own" applies to the **person**, not the role. A purchase needs at least two people. The payment confirmer and the approver differ, and so do the sender and the closer.

## 3. Secrets and files

- Secrets are files on the server, outside the repository, readable only by the service. Each environment has its own.
- File encryption keys are kept apart from the files and the database backup.
- The web app gets no secret. Logs and Telegram get no personal data.

## 4. First release rules

Synthetic data only. Staging needs a login before any page appears and is closed to search engines. A startup check refuses to run production settings with simulation on, or simulation with a real payment provider configured. Test addresses only.

## 5. Pause

Any one authorised person can pause a pair, a service, the channel or everything. Resuming needs two.

## 6. Servers

- Named person for updates to the operating system, Docker, PostgreSQL and Keycloak.
- Only ports 80 and 443 are public. Keycloak's console and all databases are private.
- Nightly encrypted backup to a second server. Restore test before Day 10, then every quarter.
- Uptime check from the second server, by Telegram and email.

## 7. Before real money

1. Outside security test of website, API and admin. Critical and high findings fixed and tested again.
2. Ledger reviewed by an accountant and an engineer.
3. Written rule for the company's external wallet: who holds access, second approval, limits, allowed addresses, daily check, lost device.
4. Runbooks: suspected theft, wrong payment, uncertain transfer, data leak, lost server, leaked token.
5. Threat model per phase kept up to date.

AI review does not replace points 1 and 2.
