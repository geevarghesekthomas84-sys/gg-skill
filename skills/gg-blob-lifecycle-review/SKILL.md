---
name: gg-blob-lifecycle-review
description: Use for a read-only review of code or changes involving object storage references and cleanup.
---

# Review object storage references and cleanup

## What this skill does

Find actionable defects in object storage references and cleanup, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: cleanup never deletes a blob still referenced by a record. Check whether existing guards prevent it. When reviewing a change, also check whether that change introduced the issue. Trace the source of truth, transaction boundary, and readers of derived data. Consider partial failure and migration compatibility.

## Workflow

1. Establish the requested scope. If there is a change, identify its diff base; otherwise review current behavior without inventing a diff. Read relevant callers, contracts, and tests.
2. Trace object storage references and cleanup through a realistic normal case and a case involving concurrent detach and retry.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (cleanup never deletes a blob still referenced by a record), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. State whether it was introduced by a change when that can be verified. Make no edits or remote comments on a review-only request.
