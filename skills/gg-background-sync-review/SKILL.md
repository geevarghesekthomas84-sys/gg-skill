---
name: gg-background-sync-review
description: Use for a read-only code review of changes to mobile synchronization under OS scheduling.
---

# Review mobile synchronization under OS scheduling

Establish the diff base and trace changed code for mobile synchronization under OS scheduling through callers and tests. Look for a concrete input or state that violates this invariant: interrupted sync resumes without duplicate mutation. Verify that existing guards do not already handle it.

Prioritize findings that affect app kill and reconnect. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
