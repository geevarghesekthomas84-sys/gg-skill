---
name: gg-slo-alerting-review
description: Use for a read-only code review of changes to user-facing service level alerts.
---

# Review user-facing service level alerts

Establish the diff base and trace changed code for user-facing service level alerts through callers and tests. Look for a concrete input or state that violates this invariant: alerts trigger on sustained user impact rather than noise. Verify that existing guards do not already handle it.

Prioritize findings that affect burn-rate window and recovery. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
