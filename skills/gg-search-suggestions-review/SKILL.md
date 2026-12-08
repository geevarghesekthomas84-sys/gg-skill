---
name: gg-search-suggestions-review
description: Use for a read-only code review of changes to asynchronous search suggestions.
---

# Review asynchronous search suggestions

Establish the diff base and trace changed code for asynchronous search suggestions through callers and tests. Look for a concrete input or state that violates this invariant: late responses cannot replace newer query results. Verify that existing guards do not already handle it.

Prioritize findings that affect out-of-order responses and empty query. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
