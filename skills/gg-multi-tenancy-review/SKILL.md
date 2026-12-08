---
name: gg-multi-tenancy-review
description: Use for a read-only code review of changes to tenant isolation in data and caches.
---

# Review tenant isolation in data and caches

Establish the diff base and trace changed code for tenant isolation in data and caches through callers and tests. Look for a concrete input or state that violates this invariant: tenant identity scopes every read write and cache key. Verify that existing guards do not already handle it.

Prioritize findings that affect cross-tenant request matrix. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
