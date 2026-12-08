---
name: gg-backpressure-review
description: Use for a read-only code review of changes to control of work entering a busy system.
---

# Review control of work entering a busy system

Establish the diff base and trace changed code for control of work entering a busy system through callers and tests. Look for a concrete input or state that violates this invariant: overload is rejected or queued within a known bound. Verify that existing guards do not already handle it.

Prioritize findings that affect slow consumer and traffic burst. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
