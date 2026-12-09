---
name: gg-mobile-device-matrix-review
description: Use for a read-only review of code or changes involving tests across device capabilities.
---

# Review tests across device capabilities

## What this skill does

Find actionable defects in tests across device capabilities, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: critical flows work on the minimum supported device. Check whether existing guards prevent it. When reviewing a change, also check whether that change introduced the issue. Choose the observable contract and the lowest layer that can detect a broken result. Control time, randomness, and external state when relevant.

## Workflow

1. Establish the requested scope. If there is a change, identify its diff base; otherwise review current behavior without inventing a diff. Read relevant callers, contracts, and tests.
2. Trace tests across device capabilities through a realistic normal case and a case involving low memory and denied permission.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (critical flows work on the minimum supported device), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. State whether it was introduced by a change when that can be verified. Make no edits or remote comments on a review-only request.
