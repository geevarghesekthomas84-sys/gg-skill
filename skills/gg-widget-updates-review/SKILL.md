---
name: gg-widget-updates-review
description: Use for a read-only code review of changes to home-screen widget refresh and actions.
---

# Review home-screen widget refresh and actions

Establish the diff base and trace changed code for home-screen widget refresh and actions through callers and tests. Look for a concrete input or state that violates this invariant: stale widget data cannot trigger an invalid action. Verify that existing guards do not already handle it.

Prioritize findings that affect app logout and delayed refresh. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
