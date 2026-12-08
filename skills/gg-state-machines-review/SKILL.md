---
name: gg-state-machines-review
description: Use for a read-only code review of changes to explicit state transitions.
---

# Review explicit state transitions

Establish the diff base and trace changed code for explicit state transitions through callers and tests. Look for a concrete input or state that violates this invariant: invalid transitions cannot mutate persisted state. Verify that existing guards do not already handle it.

Prioritize findings that affect transition matrix. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
