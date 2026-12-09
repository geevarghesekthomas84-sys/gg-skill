---
name: gg-client-retries-review
description: Use for a read-only review of code or changes involving outbound API retries and backoff.
---

# Review outbound API retries and backoff

## What this skill does

Find actionable defects in outbound API retries and backoff, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: retries occur only for operations safe to repeat. Check whether existing guards prevent it. When reviewing a change, also check whether that change introduced the issue. Follow the request from parsing through authorization and side effects to the response contract. Account for retries and old clients where relevant.

## Workflow

1. Establish the requested scope. If there is a change, identify its diff base; otherwise review current behavior without inventing a diff. Read relevant callers, contracts, and tests.
2. Trace outbound API retries and backoff through a realistic normal case and a case involving rate limit and non-idempotent write.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (retries occur only for operations safe to repeat), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. State whether it was introduced by a change when that can be verified. Make no edits or remote comments on a review-only request.
