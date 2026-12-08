---
name: gg-rollback-plan-review
description: Use for a read-only code review of changes to reversible deployment changes.
---

# Review reversible deployment changes

Establish the diff base and trace changed code for reversible deployment changes through callers and tests. Look for a concrete input or state that violates this invariant: rollback remains possible after schema and code changes. Verify that existing guards do not already handle it.

Prioritize findings that affect rehearse previous release. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
