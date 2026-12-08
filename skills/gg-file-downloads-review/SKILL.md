---
name: gg-file-downloads-review
description: Use for a read-only code review of changes to browser download actions and status.
---

# Review browser download actions and status

Establish the diff base and trace changed code for browser download actions and status through callers and tests. Look for a concrete input or state that violates this invariant: failed downloads are visible and retriable. Verify that existing guards do not already handle it.

Prioritize findings that affect expired link and interrupted transfer. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
