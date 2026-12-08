---
name: gg-battery-efficiency-review
description: Use for a read-only code review of changes to background work and battery use.
---

# Review background work and battery use

Establish the diff base and trace changed code for background work and battery use through callers and tests. Look for a concrete input or state that violates this invariant: background polling stops when no longer needed. Verify that existing guards do not already handle it.

Prioritize findings that affect foreground background transition. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
