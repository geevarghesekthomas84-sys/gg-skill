---
name: gg-evaluation-datasets-review
description: Use for a read-only code review of changes to versioned datasets for agent evaluation.
---

# Review versioned datasets for agent evaluation

Establish the diff base and trace changed code for versioned datasets for agent evaluation through callers and tests. Look for a concrete input or state that violates this invariant: evaluation examples remain reproducible and uncontaminated. Verify that existing guards do not already handle it.

Prioritize findings that affect seed replay and held-out case. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
