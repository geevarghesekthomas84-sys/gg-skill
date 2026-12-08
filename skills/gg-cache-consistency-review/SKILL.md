---
name: gg-cache-consistency-review
description: Use for a read-only code review of changes to consistency boundaries for cached reads.
---

# Review consistency boundaries for cached reads

Establish the diff base and trace changed code for consistency boundaries for cached reads through callers and tests. Look for a concrete input or state that violates this invariant: staleness window is explicit for each user flow. Verify that existing guards do not already handle it.

Prioritize findings that affect write-followed-by-read and expiry. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
