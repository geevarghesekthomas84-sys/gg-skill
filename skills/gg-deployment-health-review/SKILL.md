---
name: gg-deployment-health-review
description: Use for a read-only code review of changes to post-deploy health verification.
---

# Review post-deploy health verification

Establish the diff base and trace changed code for post-deploy health verification through callers and tests. Look for a concrete input or state that violates this invariant: health checks reflect user-facing dependencies. Verify that existing guards do not already handle it.

Prioritize findings that affect dependency outage and recovery. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
