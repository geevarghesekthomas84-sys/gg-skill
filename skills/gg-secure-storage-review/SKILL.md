---
name: gg-secure-storage-review
description: Use for a read-only code review of changes to mobile credential persistence.
---

# Review mobile credential persistence

Establish the diff base and trace changed code for mobile credential persistence through callers and tests. Look for a concrete input or state that violates this invariant: credentials are not stored in ordinary preferences. Verify that existing guards do not already handle it.

Prioritize findings that affect logout reinstall and backup. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
