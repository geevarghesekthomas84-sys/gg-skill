---
name: gg-long-running-jobs-review
description: Use for a read-only code review of changes to asynchronous job status APIs.
---

# Review asynchronous job status APIs

Establish the diff base and trace changed code for asynchronous job status APIs through callers and tests. Look for a concrete input or state that violates this invariant: clients can distinguish queued running failed and complete. Verify that existing guards do not already handle it.

Prioritize findings that affect polling and retry after failure. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
