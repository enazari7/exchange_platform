# Answer to the final FIRST review

2027-01-01. Reviewed version: commit `5d28908`, tree `d515193`. Documents, examples, tests on paper and mockups were corrected. There is still no application, so no application test has run.

## 1. Your decisions

| Decision | Now in the documents | Proof |
|---|---|---|
| **Matching starts at zero.** No invented purchase, no invented price | [Opening balances and matching](../TREASURY-AND-PNL.md#opening-balances-and-matching): four separate numbers, with an example | Opening entries no longer touch the currency position |
| **Reconciliation with opening and other movements** | [Three checks](../TREASURY-AND-PNL.md#6-ledger-entries). Check 3 explains own money line by line | Example: 549,975 = 700,000 − 150,000 − 25 |
| **No configurable order** | Fixed by time. Removed from the settings. Effect on single days is [written down](../TREASURY-AND-PNL.md#why-first-in-first-out) | T-5 is a technical default, not a question |
| **Open amounts carry over** | Unchanged, over days, months and years | Example 2 |
| **D-27: toman, stored in rial** | Approved in the [register](../DECISIONS.md) | |
| **TRY and USD each day, at our buying rate** | [Rule and table](../TREASURY-AND-PNL.md#the-same-result-in-try-and-usd): saved at a configurable closing time, with time, source and rule version | Example: 42,200,000 toman = 7,656.40 TRY, 173.25 USD as sum of two days |
| **Missing rate** | Toman report is published. The equivalent says "not available". By hand with source and reason | Mockup shows this case |
| **Weeks and months** | "Sum of daily equivalents" and "period total at the rate of …" are two named lines | 7,656.40 against 7,644.93 TRY |

**Confirmed afterwards:** "our buying rate" is the buying price of the **Public** level by default. Staff with the permission can choose another level in the report settings. Closed reports keep their level and rate.

## 2. Findings

| Finding | Correction | Where | Tests |
|---|---|---|---|
| **F1 Trade legs** | One trade per source record and journal. One leg, or two legs with equal base value when toman is not in the pair. Written together or not at all. A repeated command returns the first trade. A reversal is a new trade that names the original | [Treasury 3](../TREASURY-AND-PNL.md#one-trade-one-or-two-legs), [data model](../DATABASE.md#3-rules-that-prevent-loss-or-duplicates) | Conversion, retry, crash, two workers, reversal in three states |
| **F2 Supplier deals** | Draft, agreed, partly settled, completed, cancelled, failed. **Only the part that is both paid and delivered is a trade.** The agreement makes no ledger entry and no result | [Treasury 5](../TREASURY-AND-PNL.md#supplier-deals) and its [entries](../TREASURY-AND-PNL.md#6-ledger-entries) | In parts, same step twice, same moment, cancel against delivery, late typing |
| **F3 Several instructions** | Received and reserved are two numbers for each account. Room is kept as long as the customer may have paid, until the transit period is over **and** the bank was checked. Old, unnamed and unauthorised accounts each have a rule | [Room on an account](../WORKFLOWS.md#room-on-a-receiving-account), [money on another account](../WORKFLOWS.md#money-on-an-old-or-another-account) | Last room, replace while paying, paid twice, daily comparison. One credit and one commission in all |
| **F4 Email** | Identity never verifies a mailbox. Assisted registration leaves it unverified, without recovery by email, with a required second factor. **Postponed if five points cannot be proven with Keycloak** | [Notifications 5](../NOTIFICATIONS.md#5-when-the-email-does-not-arrive) | Refusals, real owner registers later, the five points |

**Result:** the Product Owner reported on 2027-01-01 that the FIRST review passed at `17a55bfacafc49dca55401da8528dfcf8c216372`, with one acceptance note for PR 7: money on another account must not release the first reservation early. The rule in F3 had allowed that. It is [corrected](../WORKFLOWS.md#money-on-an-old-or-another-account) and has its [own test](../TESTING.md).

## 3. Still open

| ID | State |
|---|---|
| D-16, D-18 | Pending. Needed before PR 1 |
| D-28 | Pending. No cash from or to customers until you decide |
| D-29 | Pending. Company name only until counsel approves others |
| D-24 | Formal accounts. Before real operation, not before building |
| D-25 | Plan name only. **No spending is authorised.** The earlier suggested limits were removed |

## 4. Schedule and cost

| | Change |
|---|---|
| Pull requests | None. Still 22, same order |
| New services, paid or free | None |
| Extra work, our rough estimate | About 2 active hours and 14 M tokens, in PR 4, 7, 10b and 13b. This is under 3% and inside the existing range, so the plan tables stay as they are |
| Demonstration | Day 10 to 12 stays the target. PR 7 gets a little more work, so **Day 12** is the safer date |

## 5. Limits of this answer

- The examples were calculated with a small reference program outside the repository. The real tests come with each pull request.
- Whether Keycloak allows assisted registration safely is **not known yet**. PR 3b finds out first.
- An account can look full while old reservations wait for the transit period. That is the price of never promising too much.
- If old stock is sold and never bought back, the sale stays open and shows no result.
