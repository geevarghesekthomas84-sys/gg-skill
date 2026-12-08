---
name: gg-canary-rollout-review
description: Use for a read-only code review of changes to progressive deployment to small cohorts.
---

# Review progressive deployment to small cohorts

Establish the diff base and trace changed code for progressive deployment to small cohorts through callers and tests. Look for a concrete input or state that violates this invariant: rollback triggers before widespread user impact. Verify that existing guards do not already handle it.

Prioritize findings that affect bad canary and healthy baseline. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
