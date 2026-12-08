---
name: gg-queue-workers-review
description: Use for a read-only code review of changes to background worker processing.
---

# Review background worker processing

Establish the diff base and trace changed code for background worker processing through callers and tests. Look for a concrete input or state that violates this invariant: crashes do not lose work or produce duplicate external effects. Verify that existing guards do not already handle it.

Prioritize findings that affect retry and worker interruption. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
