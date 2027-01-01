# Final refinements before implementation

| | |
|---|---|
| Author | Claude Code |
| Date | 2027-01-01 |
| Based on commit | `63e18d0c67a2ccda9adbc795f0113a3fd186965f` |
| Input | Product Owner's "Final Product Refinements Before Implementation", 13 sections |
| Next | FIRST review (ChatGPT), SECOND review (Codex), then the owner's approval |
| Pull request | [enazari7/exchange_platform#1](https://github.com/enazari7/exchange_platform/pull/1) |

## 1. Result

All thirteen sections are planned. The architecture stays. Nothing was built, bought or activated.

**The price of it:** five more pull requests, about 22 more active hours, 156 million more tokens and **$166 more** at list prices. The complete first release moves from Day 13 to **Day 18**, the complete test system from Day 19 to **Day 26**.

**Our advice to keep the start small:** PR 1 to 8 already give a usable office, from registration to a credited wallet, merged on **Day 13**. The role editor, manual quotes, video and the Automation Center follow within five days.

## 2. Requirements and where they are

| # | Confirmed requirement | Where | PR |
|---|---|---|---|
| 1 | Video verification in the browser | [KYC 10](../KYC.md#10-video-verification-in-the-browser) | 6b |
| 2 | Users, roles, permissions | [PERMISSIONS](../PERMISSIONS.md) | 2, 3b |
| 3 | Customer notifications, manual email check | [NOTIFICATIONS](../NOTIFICATIONS.md) | 8, 3b |
| 4 | Several payment destinations | [WORKFLOWS 2](../WORKFLOWS.md#payment-instructions), [LEDGER](../LEDGER.md#one-request-two-company-accounts) | 7 |
| 5 | Rate sources by API or web page | [RATES 3](../RATES-AND-TELEGRAM.md#3-sources-and-settings), [RATE-SOURCES](../RATE-SOURCES.md#permission-for-web-pages) | 5 |
| 6 | Continuity when prices or automation fail | [OPERATIONS](../OPERATIONS.md) | 5, 7b, 9 |
| 7 | Requests created by staff | [OPERATIONS 1](../OPERATIONS.md#staff-created-request) | 7b |
| 8 | Commission settings and single cases | [COMMISSIONS](../COMMISSIONS.md#one-case-only) | 5, 7b |
| 9 | Telegram schedules | [RATES 8](../RATES-AND-TELEGRAM.md#post-schedules) | 12 |
| 10 | Treasury, stock, operational result | [TREASURY-AND-PNL](../TREASURY-AND-PNL.md) | 4, 7, 10b, 13b |
| 11 | Functions for administrators | [ADMIN](../ADMIN-CONFIGURATION.md#3-screens), [border to a developer](../OPERATIONS.md#4-where-staff-end-and-a-developer-begins) | 3 to 14 |
| 12 | Mockups | [design](../design/README.md#daily-operation-the-final-refinements) | |
| 13 | Plan, cost, register | [DELIVERY-PLAN](../DELIVERY-PLAN.md), [TOKEN-BUDGET](../TOKEN-BUDGET.md), [DECISIONS](../DECISIONS.md) | |

Our own recommendations are kept apart from your decisions: [T-1 to T-10](../DECISIONS.md#2-technical-recommendations).

## 3. Where we add a limit, and why

| Wish | What we plan | Why |
|---|---|---|
| Random video challenge | As asked, with a staff checklist and low limits | It stops old recordings. **It is not certified liveness detection** and a good live deepfake can pass |
| No dependence on a developer | For all daily failures, with one exception: **a changed page or API needs a new reader** | Free address and pattern fields can silently deliver a wrong price. Meanwhile: fallback or manual rate, without a release |
| Reading public web pages | Built against sample pages, switched off | None of the three operators has given written permission. tgju.org demands an agreement |
| Manual email confirmation | Only with a code in the customer's own browser. Recovery by that mailbox stays off | Otherwise an employee could take over an account |
| Split payments | Every limit looks at the total. Parts below a reporting threshold go to compliance first | Your own rule, made technical |
| Profit for each day | Only matched amounts count. A closed day never changes | The rest is an estimate. Accounting may differ |
| Retry buttons | For messages and price reading, never for money | Uncertain money needs evidence |
| Certified permission library | `@nestjs/authorization`, released in December 2026, with a small replacement ready | It is new. We do not want to depend on it |

## 4. The FIRST review, checked again

Each of the 13 findings was read again against the new functions. No protection was removed.

| Finding | Still holds? | What the refinements added |
|---|---|---|
| P1-01 Bank recall | Yes | Recall of one of several payments. Effect on results: the opposite trade at the original price |
| P1-02 Exposure limits | Yes | Manual quotes and staff requests pass the same check at acceptance. Personal limits use the same lock method |
| P1-03 Expiry | Yes | The **last** payment that completes the amount decides |
| P1-04 Allocation, refunds | Yes, extended | Allocation points to a payment instruction. Each transfer goes back to its own origin |
| P1-05 Versions of terms | Yes | One settlement and one commission for a request, also with several payments. A waiver after acceptance needs new terms |
| P1-06 Payout safety | Yes | The Automation Center cannot repeat payouts |
| P1-07 Policy changes | Yes | A changed role applies at the next click |
| P2-01 Commission sides | Yes | Unchanged |
| P2-02 Email tests | Yes | Manual confirmation has its own tests |
| P2-03 Ledger rules | Yes | New lock for matching, for each currency. Full reversals only |
| P2-04 Telegram | Yes | Uncertain posts are never repeated, also in repeating schedules |
| P2-05 Plan and budget | Yes | One calculation creates all tables |
| P2-06 Gates | Yes | New gate GS for every live rate source. Video and receiving accounts added to G3 and G4 |

## 5. Questions for you

One set. **Only the first two stop the start.**

| ID | Question | Our suggestion | Needed |
|---|---|---|---|
| **D-16** | Do you approve this baseline with our recommendations T-1 to T-10? | Yes, after both reviews | **Before PR 1** |
| **D-18** | Which server, and who passes work between the reviewers each day? | 4 cores, 8 GB, and one named person | **Before PR 1** |
| D-25 | Which Claude plan, and may we work up to $220 before PR 5 is merged and $800 in total? | Yes, as points to stop and ask | Before PR 1 is useful |
| D-27 | Is the operational result measured in toman? | Yes, as in your examples | Before PR 7 |
| D-28 | May customers pay or receive cash? | No in v1 | Before PR 7 |
| D-29 | Are all receiving accounts in the company's name? | Company name only | Before real money |
| D-24 | Does your accountant accept the matching model? [Seven points](../TREASURY-AND-PNL.md#9-questions-for-the-accountant-d-24) | Ask now, build with defaults | Before the pilot |

Licence, sanctions, source permissions and the other launch conditions are in the [register](../DECISIONS.md#5-needed-before-real-customers-or-money) and the [gates](../COMPLIANCE.md#4-gates).

## 6. Estimates, before and after

| Expected case | After the FIRST review | **Now** | Range now |
|---|---|---|---|
| Registration to credited wallet, merged | Day 11 | **Day 13** | 6 to 34 |
| Complete first release | Day 13 | **Day 18** | 8 to 49 |
| Feature-complete test system | Day 19 | **Day 26** | 11 to 71 |
| Software ready for a pilot | Day 21 | **Day 28** | 12 to 78 |
| Active Claude hours | 57 | **79** | 54 to 144 |
| Pull requests | 17 | **22** | |
| Tokens | 412 M | **568 M** | 270 M to 1,366 M |
| API-equivalent | $433 | **$599** | $325 to $1,330 |
| Monthly while building | $0 to $2 | **$0 to $2** | |

- **Day 10 demonstration: only just possible.** The purchase path is expected to be finished on the branch during Day 10, before its first review. Plan it for **Day 12**.
- **Promise to others:** first release in 23 days, complete test system in 34.
- **Reviews:** both follow every pull request. Fifteen are critical. One lost review day moves the end by up to a day. Review speed has still not been measured.
- **No new paid service.** FFmpeg and all added libraries are free. A limited live operation stays at $0 to about $75 a month, with a little more storage for videos.
- What each refinement costs: [table](../DELIVERY-PLAN.md#1-summary-expected-case).

## 7. Checks made

| Check | Result |
|---|---|
| Links, anchors, tables | Pass, by script |
| Diagrams | 10 drawn without error |
| Ledger examples | 49 journals, each balanced per currency |
| Matching examples | A small reference calculation gives 35,000,000, 42,500,000 and 27,500,000 and the other numbers of the page. 3,000 random books of 25 trades kept both rules |
| Plan and token totals | Add up, from one calculation |
| Screens | 144 pages at three widths, no sideways scrolling. Persian and Turkish looked at by eye |

## 8. Limits of this work

- **No application code and no test of it.** Every "test" in the documents is a requirement for a later pull request.
- Video recording was **not** tried on real phones. Browser support comes from published documentation.
- `@nestjs/authorization` and the Keycloak functions were read, not run.
- No live call to any rate source. Their permission is still missing.
- No legal or accounting advice. Splitting, face videos and receiving accounts need counsel.
- Persian and Turkish wording needs a native speaker with financial knowledge.
- Time and token numbers can be wrong by a third until PR 1 is measured.
