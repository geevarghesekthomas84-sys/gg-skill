---
name: gg-concurrent-tests-review
description: Use for a read-only code review of changes to race and interleaving regression tests.
---

# Review race and interleaving regression tests

Establish the diff base and trace changed code for race and interleaving regression tests through callers and tests. Look for a concrete input or state that violates this invariant: the test fails for the harmful interleaving. Verify that existing guards do not already handle it.

Prioritize findings that affect parallel writes and lock contention. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
