---
name: gg-data-locality-review
description: Use for a read-only code review of changes to placement of data and computation.
---

# Review placement of data and computation

Establish the diff base and trace changed code for placement of data and computation through callers and tests. Look for a concrete input or state that violates this invariant: cross-region calls are explicit in latency and residency decisions. Verify that existing guards do not already handle it.

Prioritize findings that affect region outage and residency rule. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
