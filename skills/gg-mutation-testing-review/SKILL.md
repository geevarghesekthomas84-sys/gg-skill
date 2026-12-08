---
name: gg-mutation-testing-review
description: Use for a read-only code review of changes to verification that assertions catch regressions.
---

# Review verification that assertions catch regressions

Establish the diff base and trace changed code for verification that assertions catch regressions through callers and tests. Look for a concrete input or state that violates this invariant: surviving mutations are inspected before claiming coverage. Verify that existing guards do not already handle it.

Prioritize findings that affect changed branch and surviving mutant. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
