---
name: gg-read-replicas-review
description: Use for a read-only code review of changes to replica-backed reads after writes.
---

# Review replica-backed reads after writes

Establish the diff base and trace changed code for replica-backed reads after writes through callers and tests. Look for a concrete input or state that violates this invariant: read-after-write flows do not silently show stale state. Verify that existing guards do not already handle it.

Prioritize findings that affect replica lag and failover. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
