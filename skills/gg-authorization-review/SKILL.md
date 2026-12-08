---
name: gg-authorization-review
description: Use for a read-only code review of changes to object-level access decisions.
---

# Review object-level access decisions

Establish the diff base and trace changed code for object-level access decisions through callers and tests. Look for a concrete input or state that violates this invariant: ownership is checked on every object operation. Verify that existing guards do not already handle it.

Prioritize findings that affect cross-account read and write. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
