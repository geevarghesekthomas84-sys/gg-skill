---
name: gg-date-inputs-review
description: Use for a read-only code review of changes to date and time entry across locales.
---

# Review date and time entry across locales

Establish the diff base and trace changed code for date and time entry across locales through callers and tests. Look for a concrete input or state that violates this invariant: stored instants and displayed local times remain distinguishable. Verify that existing guards do not already handle it.

Prioritize findings that affect DST boundary and invalid date. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
