---
name: gg-cost-observability-review
description: Use for a read-only code review of changes to attribution of cloud spend to workloads.
---

# Review attribution of cloud spend to workloads

Establish the diff base and trace changed code for attribution of cloud spend to workloads through callers and tests. Look for a concrete input or state that violates this invariant: cost reports identify owner and anomalous growth. Verify that existing guards do not already handle it.

Prioritize findings that affect idle resource and traffic spike. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
