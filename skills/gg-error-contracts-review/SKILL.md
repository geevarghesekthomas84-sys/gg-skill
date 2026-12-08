---
name: gg-error-contracts-review
description: Use for a read-only code review of changes to structured API errors.
---

# Review structured API errors

Establish the diff base and trace changed code for structured API errors through callers and tests. Look for a concrete input or state that violates this invariant: private stack traces never reach clients. Verify that existing guards do not already handle it.

Prioritize findings that affect validation and internal failures. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
