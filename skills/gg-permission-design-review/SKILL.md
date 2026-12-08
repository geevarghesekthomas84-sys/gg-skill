---
name: gg-permission-design-review
description: Use for a read-only code review of changes to least-privilege service permissions.
---

# Review least-privilege service permissions

Establish the diff base and trace changed code for least-privilege service permissions through callers and tests. Look for a concrete input or state that violates this invariant: a role can perform required tasks but not adjacent privileged tasks. Verify that existing guards do not already handle it.

Prioritize findings that affect allow and deny matrix. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
