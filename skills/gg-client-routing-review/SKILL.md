---
name: gg-client-routing-review
description: Use for a read-only code review of changes to navigation and deep links.
---

# Review navigation and deep links

Establish the diff base and trace changed code for navigation and deep links through callers and tests. Look for a concrete input or state that violates this invariant: refreshing a deep link restores the intended page. Verify that existing guards do not already handle it.

Prioritize findings that affect direct URL and back navigation. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
