---
name: gg-focus-management-review
description: Use for a read-only code review of changes to focus after dialogs and route changes.
---

# Review focus after dialogs and route changes

Establish the diff base and trace changed code for focus after dialogs and route changes through callers and tests. Look for a concrete input or state that violates this invariant: focus returns to the invoking control when a dialog closes. Verify that existing guards do not already handle it.

Prioritize findings that affect open close and Escape paths. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
