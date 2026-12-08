---
name: gg-hallucination-checks-review
description: Use for a read-only code review of changes to verification of generated factual claims.
---

# Review verification of generated factual claims

Establish the diff base and trace changed code for verification of generated factual claims through callers and tests. Look for a concrete input or state that violates this invariant: unsupported claims are flagged before publication. Verify that existing guards do not already handle it.

Prioritize findings that affect missing citation and contradicted source. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
