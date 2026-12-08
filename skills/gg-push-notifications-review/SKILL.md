---
name: gg-push-notifications-review
description: Use for a read-only code review of changes to push delivery and navigation.
---

# Review push delivery and navigation

Establish the diff base and trace changed code for push delivery and navigation through callers and tests. Look for a concrete input or state that violates this invariant: duplicate pushes do not create duplicate actions. Verify that existing guards do not already handle it.

Prioritize findings that affect permission denied and repeated payload. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
