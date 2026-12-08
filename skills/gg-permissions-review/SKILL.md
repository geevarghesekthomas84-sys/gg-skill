---
name: gg-permissions-review
description: Use for a read-only code review of changes to camera location and notification permissions.
---

# Review camera location and notification permissions

Establish the diff base and trace changed code for camera location and notification permissions through callers and tests. Look for a concrete input or state that violates this invariant: denial keeps the core task usable. Verify that existing guards do not already handle it.

Prioritize findings that affect denied limited and granted states. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
