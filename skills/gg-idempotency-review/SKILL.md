---
name: gg-idempotency-review
description: Use for a read-only code review of changes to idempotent write endpoints.
---

# Review idempotent write endpoints

Establish the diff base and trace changed code for idempotent write endpoints through callers and tests. Look for a concrete input or state that violates this invariant: repeated keys do not duplicate side effects. Verify that existing guards do not already handle it.

Prioritize findings that affect retry the same request. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
