# Response to the FIRST review

| | |
|---|---|
| Reviewed commit | `e696f4ff8e4809cea3b6ed7afd60a14f4e48168d` |
| Verdict received | Request changes, targeted documentation corrections |
| Pull request | [enazari7/exchange_platform#1](https://github.com/enazari7/exchange_platform/pull/1) |
| Result | 13 findings: 12 accepted, 1 partially accepted, 0 disputed |

No product decision was changed. D-20, D-21 and D-23 stand. No code was written. Every "test" below is a requirement for a later pull request. **None has been run.**

## Summary

| Finding | Answer | Main change | Built in PR | Added time | Added cost |
|---|---|---|---|---|---|
| [P1-01](#p1-01) Bank recall | Accepted | Debt account, seven balanced cases | 4, 7, 10 | 0.7 h | $4.10 |
| [P1-02](#p1-02) Exposure limits | Accepted | New limits, checked at acceptance | 5, 7 | 0.6 h | $3.10 |
| [P1-03](#p1-03) Expiry contradiction | Accepted, our error | Six times, one result table | 7 | 0.2 h | $1.00 |
| [P1-04](#p1-04) Allocation, refunds | Accepted | Bank transactions, allocations, refund steps | 4, 7, 10 | 0.6 h | $3.60 |
| [P1-05](#p1-05) Versions of terms | Accepted, our error | Each proposal is a version, one settlement | 7 | 0.2 h | $1.50 |
| [P1-06](#p1-06) Payout safety | Accepted | Numbered attempts, proof of not sent | 10, 11 | 0.4 h | $2.60 |
| [P1-07](#p1-07) Policy changes | Accepted | Table of changes, group publishing | 3, 7 | 0.3 h | $1.50 |
| [P2-01](#p2-01) Commission sides | Accepted | One measured side per service or pair | 5 | 0.1 h | $0.50 |
| [P2-02](#p2-02) Email tests | Accepted | Test list | 2 | 0.2 h | $1.00 |
| [P2-03](#p2-03) Ledger rules | Accepted | Lock order, isolation, no partial reversal | 4 | in P1-01, P1-04 | in P1-01, P1-04 |
| [P2-04](#p2-04) Telegram | Partially accepted, mostly covered | Try counter in our database | 8 | 0.1 h | $0.50 |
| [P2-05](#p2-05) Plan and budget | Accepted, our error | One figure, dependencies, corrected table | None | 0 | $0 |
| [P2-06](#p2-06) Gates | Accepted, partly covered | Seven stages in one table | None | 0 | $0 |

**Together, expected case:** 3.4 active hours, 19 million tokens and $19 more. The first release stays on Day 13. The complete test system moves from Day 18 to **Day 19**. No new monthly cost. The time and cost of each finding are a planning split of these totals, not a measurement. [Full comparison](../DELIVERY-PLAN.md#1-summary-expected-case)

## P1-01

**Bank recalls after funds have been spent. Accepted.**

- **Reasoning.** "No negative wallet" and "reverse it" cannot both be true once the money is gone. The missing part is an account for what the customer owes. The bank's debit is booked in full at once as customer debt, then recovered step by step from what is left. A purchase paid by the recalled money is undone at its original price. If the customer deposited and later converted, the conversion stays valid and recovery uses today's price.
- **Changed.** [LEDGER 4, cases A to G](../LEDGER.md#4-when-a-bank-takes-money-back), [LEDGER 5, restriction and write-off](../LEDGER.md#5-restriction-recovery-and-write-off), [WORKFLOWS 4](../WORKFLOWS.md#4-payment-problems), [SECURITY 2](../SECURITY.md#2-roles), DATABASE 1 and 2, API 5, REPORTING 2.
- **Tests.** [TESTING 4c](../TESTING.md#4c-bank-recall-pr-10), [TESTING 3](../TESTING.md#3-ledger).
- **Limits.** Whether a debt may be taken from a wallet depends on contract terms and law (D-6). A debt can stay unpaid. Then it is a loss.

## P1-02

**Atomic exposure limits. Accepted.**

- **Reasoning.** Counters are locked and raised in the same transaction that accepts the price, so two customers cannot both take the last room. A passed deadline does **not** release the limit, because money may still arrive. Requests paid from the wallet carry no risk of non-payment and are counted apart.
- **Changed.** [WORKFLOWS 10](../WORKFLOWS.md#10-exposure-limits), [ADMIN 3](../ADMIN-CONFIGURATION.md#3-screens), [LEDGER 8](../LEDGER.md#8-database-transactions-and-locks), DATABASE 1 and 3, API 5, RATES 6, REPORTING 2.
- **Tests.** [TESTING 4a](../TESTING.md#4a-exposure-limits-pr-7).
- **Limits.** The owner must set real values before real money (D-11). They are only as good as the bank and coin figures staff enter. Missing figures count as zero.

## P1-03

**Expiry and settlement. Accepted. This was our error:** TESTING was not updated with D-21.

- **Reasoning.** "Expiry" meant two things. A quote expires. A payment deadline passes, and money may still be on its way. The price depends on when the money was **sent** and whether it was booked within the transit period, never on when staff looked.
- **Evidence after the transit period.** If it proves that the money was sent and booked in time, the agreed price is given. If the money itself was booked too late, it is a late payment: old price by permission, new terms accepted by the customer, or refund.
- **Changed.** [WORKFLOWS 2, states](../WORKFLOWS.md#2-buying-currency-and-deposits), [WORKFLOWS 3, six times](../WORKFLOWS.md#six-different-times), DATABASE 1, API 5.
- **Tests.** [TESTING 4](../TESTING.md#4-settlement).
- **Limits.** Some banks do not show a sending time. Then a person decides from the bank's confirmation.

## P1-04

**Payment allocation and refunds. Accepted.**

- **Reasoning.** A bank line and its use are now separate records. One line can be split, for example into request and refund, but never used beyond its amount. Refunds use the same attempts and uncertain state as withdrawals.
- **Changed.** [LEDGER 2](../LEDGER.md#2-bank-transactions-and-allocation), [LEDGER 3](../LEDGER.md#3-refunds), DATABASE 1 and 3, API 5.
- **Tests.** [TESTING 4](../TESTING.md#4-settlement), [TESTING 4b](../TESTING.md#4b-payouts-and-refunds).
- **Limits.** Staff type bank lines by hand until a bank feed exists. Some banks repeat references. A person must confirm those. In the first release a refund is decided and booked, but **sending it comes with PR 10**. Only test money exists then.

## P1-05

**Immutable terms and revised commission. Accepted. This was our error:** "one commission record per request" did not fit a later price.

- **Reasoning.** Terms are versions. Each has its own calculation. One settlement names the final version, and the database allows only one settlement for each request.
- **Changed.** [WORKFLOWS 3, terms and proposals](../WORKFLOWS.md#terms-and-proposals), [COMMISSIONS 7](../COMMISSIONS.md#7-charged-once), DATABASE 1 and 3, API 4, RATES 6.
- **Tests.** [TESTING 4](../TESTING.md#4-settlement): accept twice, lapsed, older version, by staff, three versions.
- **Limits.** Only price and amount can be proposed again. A new address or account needs a new request.

## P1-06

**External payout safety. Accepted.** D-23 is unchanged: one person can do all of it.

- **Reasoning.** Each transfer is a numbered attempt that staff write in the transfer note, so it can be found on the statement. "Not sent" now also needs the bank's list of pending payments.
- **Changed.** [WORKFLOWS 6, payout attempts](../WORKFLOWS.md#payout-attempts), [LEDGER 6](../LEDGER.md#6-payouts-that-go-wrong), [SECURITY 9](../SECURITY.md#9-one-person-operation), ADMIN 3.
- **Tests.** [TESTING 4b](../TESTING.md#4b-payouts-and-refunds).
- **Limits.** **The software cannot prevent an operator from sending twice, or without an attempt, outside the platform.** The daily comparison finds it afterwards. Only limits in the bank and wallet reduce it.

## P1-07

**Approval policy and configuration concurrency. Accepted.**

- **Reasoning.** An approval is bound to terms version, destination, amount and rule version, and everything is checked again after taking the locks. A stricter rule applies to what is not yet done. A looser one does not. All price-related settings are published as one group with one number, and a quote reads one number only.
- **Changed.** [WORKFLOWS 11](../WORKFLOWS.md#11-when-something-changes-while-a-request-is-open), [ADMIN 1, publishing at the same time](../ADMIN-CONFIGURATION.md#publishing-at-the-same-time), DATABASE 1 and 3, API 5.
- **Tests.** [TESTING 2](../TESTING.md#2-what-must-be-proven-by-pull-request), row "3 Settings", and [TESTING 4](../TESTING.md#4-settlement).
- **Limits.** A transfer already started in the bank cannot be stopped by a new rule. It is recorded as it happened.

## P2-01

**Commission policy. Accepted.**

- **Already covered.** Thresholds and "equal is free" in [COMMISSIONS 2](../COMMISSIONS.md#2-the-rule), boundary preview and warning in [COMMISSIONS 5](../COMMISSIONS.md#5-worked-example) and [8](../COMMISSIONS.md#8-for-the-administrator), amounts marked as examples (D-11).
- **Missing.** What happens when a TRY rule and a USD rule both fit one purchase. Now exactly one side is measured. A pair rule names its side. Currency rules count only for the measured side.
- **Changed.** [COMMISSIONS 3 and 4](../COMMISSIONS.md#4-which-rule-applies), with the [example of 300 USD](../COMMISSIONS.md#both-sides-have-a-rule): charged by the USD rule, free by the TRY rule.
- **Tests.** TESTING 2, row "5 Commission".
- **Limits.** Real amounts (D-11) and the final choice of side (D-26) stay with the owner. Neither stops building.

## P2-02

**Authentication and email. Accepted.** Keycloak and Resend stay.

- **Changed.** [TESTING 5](../TESTING.md#5-email-and-sessions), all nine points with local mocks. [SECURITY 8](../SECURITY.md#8-email-verification-and-recovery): our count includes Keycloak's own emails, recovery has a reserved share, sessions.
- **Correction of our earlier text.** It suggested that sign-in emails always go out. They do not. If the daily limit is fully used, recovery waits too.
- **Limits.** Whether an unused older link stops working after a newer one is **not known** until PR 2 runs Keycloak. The spare provider is a manual change and no account exists.

## P2-03

**Ledger and database invariants. Accepted.**

- **Reasoning.** "Read committed" with row locks in one fixed order is enough, because each total lives in a row that is locked first. **Partial reversals are not supported.** A partial recall, return or refund is a new journal that names the original, with a running total.
- **Changed.** [LEDGER 7](../LEDGER.md#7-corrections), [LEDGER 8](../LEDGER.md#8-database-transactions-and-locks), DATABASE 2 to 4.
- **Tests.** [TESTING 3](../TESTING.md#3-ledger).
- **Limits.** The company counter lets one acceptance pass at a time. Its speed must be measured in the load test. No new infrastructure.

## P2-04

**Telegram. Partially accepted, because most was already there.** [RATES 9](../RATES-AND-TELEGRAM.md#9-delivery-and-uncertain-results) already said that an uncertain channel post is never repeated by itself, that an uncertain alert is sent once more and marked, and that Telegram has no key against duplicates. "No approvals in Telegram" is in [RATES 8](../RATES-AND-TELEGRAM.md#8-administrator-alerts).

- **Missing.** What stops the job system itself from repeating. The number of tries is now counted in our database before each send, and automatic job retry is off. A table separates internal events from outside delivery.
- **Tests.** TESTING 2, rows "8 Telegram" and "12 Channel": crash before and after sending, two workers.
- **Limits.** One marked repeat of an alert remains possible, on purpose. A missed alert would be worse.

## P2-05

**Delivery and budget. Accepted. This was our error.**

- **$410 or $414.** Both were the same figure, once rounded to ten. Every page now shows the exact one. With the corrections it is **$433**.
- **Also found.** The assumptions table in the token budget still had written tokens from revision 3 (3.4 M instead of 3.6 M at that time). It is now generated from the same model: **3.8 M**.
- **Dependencies.** [Eight points checked](../DELIVERY-PLAN.md#dependencies-checked). The real gaps were refunds, which need the payout steps of PR 10, and screening for KYC, which PR 6 now does by hand. 17 pull requests stay.
- **Day 10** is named as a target for a demonstration, not a promise. The suggested outside promise for the first release moves from 14 to 16 days, because Day 13 has no spare time.

| Expected | Before | Now |
|---|---|---|
| Registration to credited wallet, merged | Day 11 | **Day 11** |
| First release | Day 13 | **Day 13** |
| Feature-complete test system | Day 18 | **Day 19** |

- **Changed.** DELIVERY-PLAN 1 to 3, TOKEN-BUDGET 1, 3, 5 and 6, revision 3 report, description of the pull request. ROADMAP carries no dates or costs and links to the plan, so it needed no change.
- **Already covered.** Measuring after PR 1 and no assumption about a subscription: [TOKEN-BUDGET 6 and 7](../TOKEN-BUDGET.md#6-subscription-or-api), D-25. The suggested first stop rises from $150 to $200, because PR 1 to 5 alone are expected to cost about $151. It is a proposal and allows no spending.
- **Limits.** Nothing has been measured yet. An error of a third in either direction is possible.

## P2-06

**Sandbox and launch gates. Accepted, partly covered.** The gates, D-20 and the block on restricted sources existed in [COMPLIANCE 4](../COMPLIANCE.md#4-gates), [SECURITY 3 and 4](../SECURITY.md#4-first-release-rules) and D-17.

- **Missing.** One place that keeps the seven stages apart. Added as a table in COMPLIANCE 4.
- **Tests.** Startup check and secret scan: TESTING 1 and 2, row "9 Operation".
- **Limits.** The secret scan in CI exists only after PR 1. Until then it is done by script before each commit.

## Mockups

The settlement screen now asks for the time sent and the time booked, because they decide the price. The crypto delivery screen shows the attempt number. Other screens do not change.

## Checks run

| Check | Result |
|---|---|
| Links, anchors and tables in all documents | No errors |
| Mermaid diagrams | 9 of 9 valid |
| Journal examples balance per currency, by script | 33 of 33 |
| Totals of phases, pull requests and tokens | Agree within rounding |
| Screens redrawn, overflow check | No overflow |
| Search for secrets and private data | None found |

**Not done:** application tests (no application exists), a Keycloak run, a live email, legal or accounting advice, a native-speaker check of the two new Persian labels.

## Still needed before building

The next FIRST review, the SECOND review, and the owner's decisions D-16 (baseline) and D-18 (server and daily contact). This response adds no new decision. New values such as limits and transit period belong to D-11 and are needed only before real money.
