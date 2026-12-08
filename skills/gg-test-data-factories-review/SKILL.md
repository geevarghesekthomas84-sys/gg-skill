---
name: gg-test-data-factories-review
description: Use for a read-only code review of changes to maintainable realistic test data.
---

# Review maintainable realistic test data

Establish the diff base and trace changed code for maintainable realistic test data through callers and tests. Look for a concrete input or state that violates this invariant: factories keep valid defaults while exposing meaningful overrides. Verify that existing guards do not already handle it.

Prioritize findings that affect minimal record and edge override. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
