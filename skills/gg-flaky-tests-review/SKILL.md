---
name: gg-flaky-tests-review
description: Use for a read-only code review of changes to nondeterministic test diagnosis.
---

# Review nondeterministic test diagnosis

Establish the diff base and trace changed code for nondeterministic test diagnosis through callers and tests. Look for a concrete input or state that violates this invariant: retries do not hide the underlying race. Verify that existing guards do not already handle it.

Prioritize findings that affect seed time and scheduling isolation. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
