---
name: gg-integration-fixtures-review
description: Use for a read-only code review of changes to isolated database and service fixtures.
---

# Review isolated database and service fixtures

Establish the diff base and trace changed code for isolated database and service fixtures through callers and tests. Look for a concrete input or state that violates this invariant: each test starts without state from another test. Verify that existing guards do not already handle it.

Prioritize findings that affect reordered test execution. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
