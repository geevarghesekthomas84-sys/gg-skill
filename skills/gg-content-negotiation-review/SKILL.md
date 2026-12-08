---
name: gg-content-negotiation-review
description: Use for a read-only code review of changes to request and response media types.
---

# Review request and response media types

Establish the diff base and trace changed code for request and response media types through callers and tests. Look for a concrete input or state that violates this invariant: unsupported representations fail with a stable contract. Verify that existing guards do not already handle it.

Prioritize findings that affect missing Accept and wrong Content-Type. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
