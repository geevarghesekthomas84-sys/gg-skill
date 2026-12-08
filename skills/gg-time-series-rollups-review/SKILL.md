---
name: gg-time-series-rollups-review
description: Use for a read-only code review of changes to aggregated time-series data.
---

# Review aggregated time-series data

## What this skill does

Find actionable defects in changes to aggregated time-series data, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: rollups preserve boundary and timezone semantics. Check whether the changed code introduced the issue and whether existing guards already prevent it. Trace the source of truth, transaction boundary, and readers of derived data. Consider partial failure and migration compatibility.

## Workflow

1. Establish the diff base and scope; read the changed code and the callers, contracts, and tests needed to understand it.
2. Trace aggregated time-series data through a realistic normal case and a case involving late event and daylight-saving change.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (rollups preserve boundary and timezone semantics), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. Make no edits or remote comments on a review-only request.
