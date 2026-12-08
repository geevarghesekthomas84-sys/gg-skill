---
name: gg-time-dependent-tests-review
description: Use for a read-only code review of changes to deterministic tests of clocks and schedules.
---

# Review deterministic tests of clocks and schedules

Establish the diff base and trace changed code for deterministic tests of clocks and schedules through callers and tests. Look for a concrete input or state that violates this invariant: test results do not depend on wall-clock timing. Verify that existing guards do not already handle it.

Prioritize findings that affect DST boundary and delayed callback. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
