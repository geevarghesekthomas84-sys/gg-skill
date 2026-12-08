---
name: gg-rate-limits-review
description: Use for a read-only code review of changes to per-identity request limits.
---

# Review per-identity request limits

Establish the diff base and trace changed code for per-identity request limits through callers and tests. Look for a concrete input or state that violates this invariant: one client cannot consume another client's budget. Verify that existing guards do not already handle it.

Prioritize findings that affect burst reset and concurrent callers. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
