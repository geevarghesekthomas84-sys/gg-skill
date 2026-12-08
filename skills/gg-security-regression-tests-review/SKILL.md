---
name: gg-security-regression-tests-review
description: Use for a read-only code review of changes to tests for fixed authorization defects.
---

# Review tests for fixed authorization defects

Establish the diff base and trace changed code for tests for fixed authorization defects through callers and tests. Look for a concrete input or state that violates this invariant: a test proves the previous exploit no longer works. Verify that existing guards do not already handle it.

Prioritize findings that affect cross-identity request and permitted request. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
