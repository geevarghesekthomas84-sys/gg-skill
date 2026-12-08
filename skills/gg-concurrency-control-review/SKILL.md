---
name: gg-concurrency-control-review
description: Use for a read-only code review of changes to concurrent updates to shared state.
---

# Review concurrent updates to shared state

Establish the diff base and trace changed code for concurrent updates to shared state through callers and tests. Look for a concrete input or state that violates this invariant: lost updates are detected or prevented. Verify that existing guards do not already handle it.

Prioritize findings that affect parallel update collision. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
