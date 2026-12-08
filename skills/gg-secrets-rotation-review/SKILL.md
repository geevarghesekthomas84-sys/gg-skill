---
name: gg-secrets-rotation-review
description: Use for a read-only code review of changes to production credential rollover.
---

# Review production credential rollover

Establish the diff base and trace changed code for production credential rollover through callers and tests. Look for a concrete input or state that violates this invariant: rotation does not require downtime or expose old secrets. Verify that existing guards do not already handle it.

Prioritize findings that affect dual-key window and rollback. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
