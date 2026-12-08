---
name: gg-real-time-updates-review
description: Use for a read-only code review of changes to live UI updates from server events.
---

# Review live UI updates from server events

Establish the diff base and trace changed code for live UI updates from server events through callers and tests. Look for a concrete input or state that violates this invariant: duplicate or stale events cannot regress visible state. Verify that existing guards do not already handle it.

Prioritize findings that affect reconnect and out-of-order events. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
