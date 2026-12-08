---
name: gg-client-retries-review
description: Use for a read-only code review of changes to outbound API retries and backoff.
---

# Review outbound API retries and backoff

Establish the diff base and trace changed code for outbound API retries and backoff through callers and tests. Look for a concrete input or state that violates this invariant: retries occur only for operations safe to repeat. Verify that existing guards do not already handle it.

Prioritize findings that affect rate limit and non-idempotent write. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
