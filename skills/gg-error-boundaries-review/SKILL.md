---
name: gg-error-boundaries-review
description: Use for a read-only code review of changes to component failures and recovery UI.
---

# Review component failures and recovery UI

Establish the diff base and trace changed code for component failures and recovery UI through callers and tests. Look for a concrete input or state that violates this invariant: an error in one region does not erase unrelated work. Verify that existing guards do not already handle it.

Prioritize findings that affect throwing child and retry. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
