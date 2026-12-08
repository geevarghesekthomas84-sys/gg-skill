---
name: gg-secret-handling-review
description: Use for a read-only code review of changes to credential loading and logging.
---

# Review credential loading and logging

Establish the diff base and trace changed code for credential loading and logging through callers and tests. Look for a concrete input or state that violates this invariant: secrets never appear in source logs or error responses. Verify that existing guards do not already handle it.

Prioritize findings that affect startup failure and debug output. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
