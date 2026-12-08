---
name: gg-partition-management-review
description: Use for a read-only code review of changes to table partition creation and pruning.
---

# Review table partition creation and pruning

Establish the diff base and trace changed code for table partition creation and pruning through callers and tests. Look for a concrete input or state that violates this invariant: boundary records land in a queryable partition. Verify that existing guards do not already handle it.

Prioritize findings that affect month rollover and missing partition. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
