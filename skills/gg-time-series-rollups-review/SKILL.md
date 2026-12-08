---
name: gg-time-series-rollups-review
description: Use for a read-only code review of changes to aggregated time-series data.
---

# Review aggregated time-series data

Establish the diff base and trace changed code for aggregated time-series data through callers and tests. Look for a concrete input or state that violates this invariant: rollups preserve boundary and timezone semantics. Verify that existing guards do not already handle it.

Prioritize findings that affect late event and daylight-saving change. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
