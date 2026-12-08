---
name: gg-theme-switching-review
description: Use for a read-only code review of changes to light dark and high-contrast themes.
---

# Review light dark and high-contrast themes

Establish the diff base and trace changed code for light dark and high-contrast themes through callers and tests. Look for a concrete input or state that violates this invariant: stored theme choice does not cause unreadable content. Verify that existing guards do not already handle it.

Prioritize findings that affect first paint and system preference change. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
