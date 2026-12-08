---
name: gg-model-fallback-review
description: Use for a read-only code review of changes to failover between model providers.
---

# Review failover between model providers

Establish the diff base and trace changed code for failover between model providers through callers and tests. Look for a concrete input or state that violates this invariant: fallback preserves the task contract and privacy scope. Verify that existing guards do not already handle it.

Prioritize findings that affect provider outage and incompatible output. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
