---
name: gg-infrastructure-drift-review
description: Use for a read-only code review of changes to deployed infrastructure versus declared state.
---

# Review deployed infrastructure versus declared state

Establish the diff base and trace changed code for deployed infrastructure versus declared state through callers and tests. Look for a concrete input or state that violates this invariant: unreviewed drift is detected before apply. Verify that existing guards do not already handle it.

Prioritize findings that affect manual change and plan output. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
