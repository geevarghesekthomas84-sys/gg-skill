---
name: gg-request-timeouts-review
description: Use for a read-only code review of changes to server and upstream request deadlines.
---

# Review server and upstream request deadlines

Establish the diff base and trace changed code for server and upstream request deadlines through callers and tests. Look for a concrete input or state that violates this invariant: timed-out work does not keep mutating state unnoticed. Verify that existing guards do not already handle it.

Prioritize findings that affect upstream hang and client disconnect. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
