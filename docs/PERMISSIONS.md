# Staff, roles and permissions

Requirements are **confirmed** by the owner. The mechanism is recommended.

## 1. Two questions, two systems

| Question | Answered by | Holds |
|---|---|---|
| **Who are you?** | Keycloak | Password, second factor, email, sign-in sessions, staff or customer |
| **What may you do?** | PhoenixExchange database. **The only place** | Roles, permissions, limits, assignments, history |

Keycloak has roles too. We do not use them for business rights, because then two lists could disagree. Keycloak only says "this is a staff member with a second factor".

**A customer's price level is not a role.** Gold or Partner decides a price. It never gives a right, and a staff role never gives a price.

## 2. Roles

- An owner creates, copies, renames and retires roles, and ticks permissions. No code, no restart.
- One person can have several roles. Permissions are added together. There is no "forbid" rule, so the result is easy to read.
- The system ships with seven starting roles: Owner, Administrator, Operations, Finance, KYC reviewer, Content editor, Auditor. All except Owner can be changed.
- The editor shows in words what a role can do, who has it, and what changes for them, **before** saving.
- Risky combinations show a warning, for example "can change company bank accounts **and** settle payments". It is a warning, not a block, because one person may run the office (D-23).

## 3. Permissions

A fixed list in the code. A new permission comes with the feature it protects. Most have "see" and "do" apart.

| Group | Permissions |
|---|---|
| Customers | See. Edit. Block. Change price level. **Help to register. Record a received message as proof of a mailbox** |
| KYC | See cases. See documents and videos. Decide. Change KYC rules |
| Requests | See. **Create for a customer**. Review. **Assign payment instructions**. Settle. Keep an old price after late payment. Close unpaid. Refund |
| Payouts | Approve withdrawals. Send. Resolve an uncertain payout. Deliver crypto |
| Prices | See costs and margins. **Make a manual quote**. Publish prices. **Configure rate sources**. Change validity and exposure rules |
| Commission | Edit rules. **Waive or reduce in one case** |
| Company accounts | See. Edit |
| Treasury | See. Manage suppliers. **Record supplier deals and outside trades**. Move own money. Enter costs. Reconcile. Correct the ledger |
| Reports | Operations. **Profit**. Close a day. **Enter a missing rate for a report. Change report settings** |
| Exports | Without customer data. With customer data |
| Notifications | Edit events and templates. See delivery history. Send again |
| Telegram | Edit channels and schedules. Publish now |
| Automation | See. **Pause, resume, run, confirm an uncertain message** |
| Content, languages, branding | Edit. Publish |
| Administration | See audit. **Manage staff and roles** |
| **Owner only, cannot be given away** | Approval rules, payout limits, write-off, opening balances, [replacement after a wrong transfer](WORKFLOWS.md#replacement-after-a-wrong-transfer), making or removing an owner |

## 4. Limits

A person can have limits for settlement, payouts, manual quotes, commission waivers and treasury trades: **per transaction** and **per day**.

- Above the limit the button says who can do it. The request can be handed over.
- Limits count the **whole request**, never one payment instruction or one part. Parts of one deal are added together.
- Without a value the limit is zero for money actions. An owner sets it on purpose.
- A limit counter is locked and raised in the same transaction as the action, as number 7 of the [lock order](LEDGER.md#8-database-transactions-and-locks). Two actions of one person for two customers at the same moment: one waits, then sees the raised counter.
- Payouts count **everything that is sent**, also a wrong transfer and its replacement. Reversed or returned money does not lower the day's use.
- Amounts are turned into the reporting currency at the saved price. The day follows the set time zone.

Example: daily limit 100,000,000 toman, 70,000,000 used. Two settlements of 20,000,000 for two customers start together. The first makes it 90,000,000. The second would make 110,000,000 and is refused.

**From the first money action on.** PR 3 brings the limit records, the counter, the check and a plain form: an owner sets a person's limits with fresh sign-in, reason and history. Everyone starts at zero, owners too, and the first owner gets theirs at installation, written to the audit log. PR 7 uses it from its first settlement. There is no switch to go without.

Limits come on top of the [exposure limits](WORKFLOWS.md#10-exposure-limits) and the [approval rule](WORKFLOWS.md#8-who-may-do-what). One person is enough by default. Two people can be switched on for each action.

## 5. Staff accounts

| Action | Effect |
|---|---|
| Activate | Invitation to the person's own email. They set the password and second factor themselves |
| Suspend | At once: all sessions end, work claims end, sign-in is refused. Can be undone |
| Deactivate | The same, for good. The history stays |
| End sessions | For one person or everyone. The person signs in again |
| Activity | Sign-ins, actions, refused attempts |
| History | Who gave or took which right, when and why, with the state before and after |

Rights are read from the database at every request, so a change works on the next click. A started transfer follows the [table of changes](WORKFLOWS.md#11-when-something-changes-while-a-request-is-open).

## 6. What nobody can do

| Danger | Rule, enforced by the server |
|---|---|
| Give yourself more | Nobody changes their own roles or limits, or a role they hold. An owner needs another owner for that |
| Give others more than you have | A person who manages roles can only give permissions they hold themselves, and limits up to their own |
| Lose control | The last active owner cannot be removed, suspended or downgraded. Checked under a lock, so two owners cannot remove each other at the same moment |
| Hidden change | Every change needs a fresh sign-in and a reason, is recorded, and is sent to all owners |
| Act through the API instead of the screen | Every endpoint and every command checks the permission. An endpoint without a check is closed |
| Unlock a protection | No permission switches off the ledger rules, claims, fresh sign-in, audit, sanctions checks or customer acceptance |

**One owner only?** Then nobody can change the owner's own rights. We advise a second owner with a sealed second factor for emergencies.

## 7. Tools compared

Package facts from the npm registry, 2027-01-01.

| Option | Version, licence | For us | Against |
|---|---|---|---|
| **[@nestjs/authorization](https://docs.nestjs.com/security/authorization)** | 1.0.0, 4 Dec 2026, MIT | Official part of NestJS. **Closed by default:** a route without a check is refused. Works in services and jobs too, not only in routes | Very new, first published in September 2026 |
| [CASL](https://casl.js.org/) | 7.1.4, 1 Dec 2026, MIT | Mature. Strong for rules that depend on fields of a record, same rules in browser and server | We do not need such rules. In 2026 it had a [critical flaw](https://github.com/advisories/GHSA-x9vf-53q3-cvx6) and [two more](https://github.com/stalniy/casl/security/advisories) in November, one rated high. The current version is newer than these |
| [Casbin](https://casbin.org/) | 5.52.1, 30 Dec 2026, Apache-2.0 | Flexible policy files | Own policy language. Hard to show as checkboxes |
| [accesscontrol](https://github.com/onury/accesscontrol) | 3.1.7, 18 Dec 2026, MIT | Simple roles | Built around create, read, update, delete. Our actions are business steps |
| role-acl | 4.5.4, April 2020 | | Not maintained |
| Cerbos, OpenFGA | Apache-2.0 | Powerful | One more service to run and secure |
| Keycloak's own authorisation | Apache-2.0 | Already there | Rights outside our database: no shared transaction, second admin screen, harder history |

**Recommendation:** our own four tables (`roles`, `role_permissions`, `staff_roles`, `staff_limits`) and `@nestjs/authorization` to enforce them. Each check asks one function of ours: "does this person have this permission, within this limit?" If the new package disappoints in PR 2, a guard of about fifty lines replaces it and nothing else changes. **CASL is the fallback** if rules by record field are ever needed.

The admin screens use the [access checks of shadcn-admin-kit](https://marmelab.com/shadcn-admin-kit/docs/security/) to hide buttons. That is comfort. **The server decides.**

## 8. When

PR 2: the permission list, closed by default, starting roles. **PR 3: personal limits with a plain form, and their counter.** **PR 3b: role editor, full limit editor, staff accounts, history.** Before: custom roles in PR 14.
