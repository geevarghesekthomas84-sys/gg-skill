---
name: gg-keyboard-navigation-review
description: Use for a read-only code review of changes to keyboard navigation across interactive controls.
---

# Review keyboard navigation across interactive controls

Establish the diff base and trace changed code for keyboard navigation across interactive controls through callers and tests. Look for a concrete input or state that violates this invariant: focus order follows the visible task flow. Verify that existing guards do not already handle it.

Prioritize findings that affect Tab and Shift+Tab paths. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
