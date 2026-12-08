---
name: gg-cache-invalidation-review
description: Use for a read-only code review of changes to derived data cache freshness.
---

# Review derived data cache freshness

Establish the diff base and trace changed code for derived data cache freshness through callers and tests. Look for a concrete input or state that violates this invariant: mutations invalidate every affected cache key. Verify that existing guards do not already handle it.

Prioritize findings that affect write then read through cache. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
