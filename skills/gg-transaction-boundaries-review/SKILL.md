---
name: gg-transaction-boundaries-review
description: Use for a read-only code review of changes to atomic multi-record changes.
---

# Review atomic multi-record changes

Establish the diff base and trace changed code for atomic multi-record changes through callers and tests. Look for a concrete input or state that violates this invariant: partial failure leaves no half-applied business operation. Verify that existing guards do not already handle it.

Prioritize findings that affect failure between writes. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
