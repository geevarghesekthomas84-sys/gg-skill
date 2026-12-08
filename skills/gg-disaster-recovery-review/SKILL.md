---
name: gg-disaster-recovery-review
description: Use for a read-only code review of changes to recovery of service after regional failure.
---

# Review recovery of service after regional failure

Establish the diff base and trace changed code for recovery of service after regional failure through callers and tests. Look for a concrete input or state that violates this invariant: recovery steps meet measured RPO and RTO. Verify that existing guards do not already handle it.

Prioritize findings that affect restore drill and missing dependency. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
