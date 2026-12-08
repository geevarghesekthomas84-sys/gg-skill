---
name: gg-request-validation-review
description: Use for a read-only code review of changes to HTTP request parsing and schema validation.
---

# Review HTTP request parsing and schema validation

Establish the diff base and trace changed code for HTTP request parsing and schema validation through callers and tests. Look for a concrete input or state that violates this invariant: malformed input fails before domain mutation. Verify that existing guards do not already handle it.

Prioritize findings that affect missing wrong-type and extra fields. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
