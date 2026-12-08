---
name: gg-search-indexing-review
description: Use for a read-only code review of changes to index synchronization from primary records.
---

# Review index synchronization from primary records

Establish the diff base and trace changed code for index synchronization from primary records through callers and tests. Look for a concrete input or state that violates this invariant: deletes and updates eventually converge in search. Verify that existing guards do not already handle it.

Prioritize findings that affect update delete and replay. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
