---
name: gg-unique-constraints-review
description: Use for a read-only review of code or changes involving database uniqueness for business keys.
---

# Review database uniqueness for business keys

## What this skill does

Find actionable defects in database uniqueness for business keys, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: concurrent writers cannot create duplicate logical records. Check whether existing guards prevent it. When reviewing a change, also check whether that change introduced the issue. Trace the source of truth, transaction boundary, and readers of derived data. Consider partial failure and migration compatibility.

## Workflow

1. Establish the requested scope. If there is a change, identify its diff base; otherwise review current behavior without inventing a diff. Read relevant callers, contracts, and tests.
2. Trace database uniqueness for business keys through a realistic normal case and a case involving parallel create attempts.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (concurrent writers cannot create duplicate logical records), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. State whether it was introduced by a change when that can be verified. Make no edits or remote comments on a review-only request.
