---
name: gg-saga-compensation-review
description: Use for a read-only code review of changes to multi-step distributed transactions.
---

# Review multi-step distributed transactions

Establish the diff base and trace changed code for multi-step distributed transactions through callers and tests. Look for a concrete input or state that violates this invariant: partial completion has a defined recovery path. Verify that existing guards do not already handle it.

Prioritize findings that affect failure after external side effect. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
