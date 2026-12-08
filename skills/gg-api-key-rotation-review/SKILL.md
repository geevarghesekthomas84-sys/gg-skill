---
name: gg-api-key-rotation-review
description: Use for a read-only code review of changes to service API credential rotation.
---

# Review service API credential rotation

## What this skill does

Find actionable defects in changes to service API credential rotation, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: old and new keys overlap only for the planned window. Check whether the changed code introduced the issue and whether existing guards already prevent it. Follow the request from parsing through authorization and side effects to the response contract. Account for retries and old clients where relevant.

## Workflow

1. Establish the diff base and scope; read the changed code and the callers, contracts, and tests needed to understand it.
2. Trace service API credential rotation through a realistic normal case and a case involving rotation and revoked key.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (old and new keys overlap only for the planned window), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. Make no edits or remote comments on a review-only request.
