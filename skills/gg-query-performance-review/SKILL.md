---
name: gg-query-performance-review
description: Use for a read-only review of code or changes involving query plans for high-volume reads.
---

# Review query plans for high-volume reads

## What this skill does

Find actionable defects in query plans for high-volume reads, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: performance work preserves returned records and ordering. Check whether existing guards prevent it. When reviewing a change, also check whether that change introduced the issue. Trace the source of truth, transaction boundary, and readers of derived data. Consider partial failure and migration compatibility.

## Workflow

1. Establish the requested scope. If there is a change, identify its diff base; otherwise review current behavior without inventing a diff. Read relevant callers, contracts, and tests.
2. Trace query plans for high-volume reads through a realistic normal case and a case involving plan and result comparison.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (performance work preserves returned records and ordering), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. State whether it was introduced by a change when that can be verified. Make no edits or remote comments on a review-only request.
