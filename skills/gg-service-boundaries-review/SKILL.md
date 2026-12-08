---
name: gg-service-boundaries-review
description: Use for a read-only code review of changes to service decomposition decisions.
---

# Review service decomposition decisions

Establish the diff base and trace changed code for service decomposition decisions through callers and tests. Look for a concrete input or state that violates this invariant: a split has a clear owner for transactions and failures. Verify that existing guards do not already handle it.

Prioritize findings that affect cross-service failure scenario. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
