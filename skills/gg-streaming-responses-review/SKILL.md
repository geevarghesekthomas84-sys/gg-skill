---
name: gg-streaming-responses-review
description: Use for a read-only code review of changes to incremental API response delivery.
---

# Review incremental API response delivery

Establish the diff base and trace changed code for incremental API response delivery through callers and tests. Look for a concrete input or state that violates this invariant: client cancellation releases server resources. Verify that existing guards do not already handle it.

Prioritize findings that affect large response and early disconnect. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
