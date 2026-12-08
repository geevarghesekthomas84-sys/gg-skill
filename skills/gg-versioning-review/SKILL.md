---
name: gg-versioning-review
description: Use for a read-only code review of changes to compatible API version evolution.
---

# Review compatible API version evolution

Establish the diff base and trace changed code for compatible API version evolution through callers and tests. Look for a concrete input or state that violates this invariant: old clients keep their documented response contract. Verify that existing guards do not already handle it.

Prioritize findings that affect old and new client fixtures. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
