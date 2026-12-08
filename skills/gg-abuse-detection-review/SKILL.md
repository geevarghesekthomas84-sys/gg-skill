---
name: gg-abuse-detection-review
description: Use for a read-only code review of changes to identifying abusive account activity.
---

# Review identifying abusive account activity

Establish the diff base and trace changed code for identifying abusive account activity through callers and tests. Look for a concrete input or state that violates this invariant: legitimate bursts remain distinguishable from sustained abuse. Verify that existing guards do not already handle it.

Prioritize findings that affect burst and distributed attempts. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
