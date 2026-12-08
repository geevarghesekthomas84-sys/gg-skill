---
name: gg-batch-endpoints-review
description: Use for a read-only code review of changes to multi-item API operations.
---

# Review multi-item API operations

Establish the diff base and trace changed code for multi-item API operations through callers and tests. Look for a concrete input or state that violates this invariant: partial results identify exactly which items changed. Verify that existing guards do not already handle it.

Prioritize findings that affect mixed valid and invalid items. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
