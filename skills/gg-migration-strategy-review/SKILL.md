---
name: gg-migration-strategy-review
description: Use for a read-only code review of changes to incremental replacement of legacy code.
---

# Review incremental replacement of legacy code

Establish the diff base and trace changed code for incremental replacement of legacy code through callers and tests. Look for a concrete input or state that violates this invariant: old and new paths agree while traffic shifts. Verify that existing guards do not already handle it.

Prioritize findings that affect shadow comparison and rollback. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
