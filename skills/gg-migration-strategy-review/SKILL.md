---
name: gg-migration-strategy-review
description: Use for a read-only code review of changes to incremental replacement of legacy code.
---

# Review incremental replacement of legacy code

## What this skill does

Find actionable defects in changes to incremental replacement of legacy code, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: old and new paths agree while traffic shifts. Check whether the changed code introduced the issue and whether existing guards already prevent it. Map owners, contracts, and failure boundaries before introducing an abstraction. Prefer evidence from callers over diagram-only reasoning.

## Workflow

1. Establish the diff base and scope; read the changed code and the callers, contracts, and tests needed to understand it.
2. Trace incremental replacement of legacy code through a realistic normal case and a case involving shadow comparison and rollback.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (old and new paths agree while traffic shifts), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. Make no edits or remote comments on a review-only request.
