---
name: gg-password-reset-review
description: Use for a read-only code review of changes to account recovery token flow.
---

# Review account recovery token flow

Establish the diff base and trace changed code for account recovery token flow through callers and tests. Look for a concrete input or state that violates this invariant: reset tokens are single-use and expire. Verify that existing guards do not already handle it.

Prioritize findings that affect consumed token and account enumeration. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
