---
name: gg-app-lifecycle-review
description: Use for a read-only code review of changes to pause resume and process restoration.
---

# Review pause resume and process restoration

Establish the diff base and trace changed code for pause resume and process restoration through callers and tests. Look for a concrete input or state that violates this invariant: unsaved user state survives lifecycle interruption. Verify that existing guards do not already handle it.

Prioritize findings that affect background and process restart. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
