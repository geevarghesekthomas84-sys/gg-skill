---
name: gg-form-validation-review
description: Use for a read-only code review of changes to client-side form validation and server error display.
---

# Review client-side form validation and server error display

Establish the diff base and trace changed code for client-side form validation and server error display through callers and tests. Look for a concrete input or state that violates this invariant: never discard entered values after validation fails. Verify that existing guards do not already handle it.

Prioritize findings that affect invalid and valid submissions. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
