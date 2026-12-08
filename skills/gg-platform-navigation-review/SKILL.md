---
name: gg-platform-navigation-review
description: Use for a read-only code review of changes to back gestures and navigation stacks.
---

# Review back gestures and navigation stacks

Establish the diff base and trace changed code for back gestures and navigation stacks through callers and tests. Look for a concrete input or state that violates this invariant: back navigation returns to the expected task state. Verify that existing guards do not already handle it.

Prioritize findings that affect deep link and repeated back. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
