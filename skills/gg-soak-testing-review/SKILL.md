---
name: gg-soak-testing-review
description: Use for a read-only code review of changes to long-duration resource stability tests.
---

# Review long-duration resource stability tests

Establish the diff base and trace changed code for long-duration resource stability tests through callers and tests. Look for a concrete input or state that violates this invariant: resource usage returns to baseline after traffic stops. Verify that existing guards do not already handle it.

Prioritize findings that affect memory growth and connection leak. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
