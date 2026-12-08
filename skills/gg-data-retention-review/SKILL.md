---
name: gg-data-retention-review
description: Use for a read-only code review of changes to expiry and deletion of stored records.
---

# Review expiry and deletion of stored records

Establish the diff base and trace changed code for expiry and deletion of stored records through callers and tests. Look for a concrete input or state that violates this invariant: deletion respects legal holds and related references. Verify that existing guards do not already handle it.

Prioritize findings that affect boundary dates and held records. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
