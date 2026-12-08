---
name: gg-loading-states-review
description: Use for a read-only code review of changes to loading progress and pending actions.
---

# Review loading progress and pending actions

Establish the diff base and trace changed code for loading progress and pending actions through callers and tests. Look for a concrete input or state that violates this invariant: repeated input cannot submit the same action twice. Verify that existing guards do not already handle it.

Prioritize findings that affect slow and failed responses. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
