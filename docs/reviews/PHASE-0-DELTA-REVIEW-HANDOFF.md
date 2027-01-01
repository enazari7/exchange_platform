# Handoff for the delta review

2027-01-01. For ChatGPT (FIRST), then Codex (SECOND). Only the corrections for the nine findings. The architecture did not change, so a new full review is not needed. Documents only.

## 1. What to review

| | Commit | Tree |
|---|---|---|
| Base, `main` | `024db1199d33bd4ec9908d44e61f5abfef0b8626` | `c7156b7fb23393b259ac84d3473c15e979f312cf` |
| **From here:** reviewed by Codex with nine findings | `4f996ec13ce65f0b789ee7694b0b1dc0bc1ad671` | `0f7d0d3900d04c908022a1efcf5876930a0f4da7` |
| **To here:** the commit that contains this page | In the description of [PR #1](https://github.com/enazari7/exchange_platform/pull/1) | Same place |

```bash
git fetch origin docs/phase-0 && git rev-parse FETCH_HEAD 'FETCH_HEAD^{tree}'
```

```bash
git diff 4f996ec13ce65f0b789ee7694b0b1dc0bc1ad671 FETCH_HEAD
```

Start with the [closure matrix](PHASE-0-SECOND-REMEDIATION.md).

## 2. Questions

| Reviewer | Please answer |
|---|---|
| **FIRST** | Do the corrections keep your earlier findings and the owner's decisions? Above all: room on receiving accounts, matching from zero, one trade with one or two legs, D-23 with one approver, D-27 with Public as default. Is anything new in scope that nobody asked for? |
| **SECOND** | Is each of F-01 to F-09 closed on paper? If not: which order of events still gives a wrong number? |

| Look hardest at | Why |
|---|---|
| [Several recalls](../LEDGER.md#several-recalls-of-one-purchase): the five steps and the debt formula | The most new arithmetic. Try orders we did not list |
| [Returned payments](../LEDGER.md#what-a-returned-payment-does) and [replacement](../WORKFLOWS.md#replacement-after-a-wrong-transfer) together | Money that left twice and comes back once |
| [Free stock](../WORKFLOWS.md#what-we-can-deliver) | Is any amount in two lines, or in none? |
| [Lock order](../LEDGER.md#8-database-transactions-and-locks) | Does any flow need to go back up? |
| [Closing time](../TREASURY-AND-PNL.md#what-counts-at-the-closing-time) | Does a late job really find the same state? |

Please use P0 to P4 and end with one verdict for the delta: pass, or changes required. Findings outside the nine are welcome only if they endanger money, people or the law.

## 3. Choices we made

Within the accepted design. Say so if you disagree:

1. A recall takes the price first and the commission last, so the commission comes back only when the whole purchase is undone.
2. If one transfer contains a right and an extra amount, returned money closes our error first.
3. A replacement needs one owner and is never a general right. A second person only if the approval rule asks for it.
4. Personal limits begin in PR 3, not PR 2, because they need settings with history and fresh sign-in.
5. Returned or reversed money does not lower a person's use for the day.
6. An outgoing line without an explanation stops new payouts from that account.

## 4. Not changed, not done

Open decisions and closed gates are those of the [earlier handoff](PHASE-0-SECOND-REVIEW-HANDOFF.md#4-not-decided-and-production-gates). No application, no application tests, no merge, no deployment, no spending, no real money. What was checked, and what was not: [section 3 of the answer](PHASE-0-SECOND-REMEDIATION.md#3-checks).
