---
name: gg-data-retention-review
description: Use for a read-only code review of changes to expiry and deletion of stored records.
---

# Review expiry and deletion of stored records

## What this skill does

Find actionable defects in changes to expiry and deletion of stored records, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: deletion respects legal holds and related references. Check whether the changed code introduced the issue and whether existing guards already prevent it. Trace the source of truth, transaction boundary, and readers of derived data. Consider partial failure and migration compatibility.

## Workflow

1. Establish the diff base and scope; read the changed code and the callers, contracts, and tests needed to understand it.
2. Trace expiry and deletion of stored records through a realistic normal case and a case involving boundary dates and held records.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (deletion respects legal holds and related references), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. Make no edits or remote comments on a review-only request.
