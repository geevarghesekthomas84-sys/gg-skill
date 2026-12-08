---
name: gg-csrf-protection-review
description: Use for a read-only code review of changes to browser state-changing requests.
---

# Review browser state-changing requests

Establish the diff base and trace changed code for browser state-changing requests through callers and tests. Look for a concrete input or state that violates this invariant: cross-site requests cannot reuse ambient credentials. Verify that existing guards do not already handle it.

Prioritize findings that affect missing and valid token. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
