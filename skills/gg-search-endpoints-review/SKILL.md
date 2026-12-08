---
name: gg-search-endpoints-review
description: Use for a read-only code review of changes to filtered search APIs.
---

# Review filtered search APIs

Establish the diff base and trace changed code for filtered search APIs through callers and tests. Look for a concrete input or state that violates this invariant: filters and sort order are deterministic across pages. Verify that existing guards do not already handle it.

Prioritize findings that affect combined filters and equal sort keys. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
