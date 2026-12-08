---
name: gg-accessible-tables-review
description: Use for a read-only code review of changes to semantic data tables and sorting.
---

# Review semantic data tables and sorting

Establish the diff base and trace changed code for semantic data tables and sorting through callers and tests. Look for a concrete input or state that violates this invariant: column headers and sort state are exposed to assistive technology. Verify that existing guards do not already handle it.

Prioritize findings that affect keyboard sort and screen reader labels. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
