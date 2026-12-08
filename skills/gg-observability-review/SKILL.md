---
name: gg-observability-review
description: Use for a read-only code review of changes to logs metrics and traces for a service.
---

# Review logs metrics and traces for a service

Establish the diff base and trace changed code for logs metrics and traces for a service through callers and tests. Look for a concrete input or state that violates this invariant: a request can be followed without exposing private data. Verify that existing guards do not already handle it.

Prioritize findings that affect trace across a failure. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
