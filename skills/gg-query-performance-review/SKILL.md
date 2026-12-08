---
name: gg-query-performance-review
description: Use for a read-only code review of changes to query plans for high-volume reads.
---

# Review query plans for high-volume reads

Establish the diff base and trace changed code for query plans for high-volume reads through callers and tests. Look for a concrete input or state that violates this invariant: performance work preserves returned records and ordering. Verify that existing guards do not already handle it.

Prioritize findings that affect plan and result comparison. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
