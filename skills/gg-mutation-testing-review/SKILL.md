---
name: gg-mutation-testing-review
description: Use for a read-only review of code or changes involving verification that assertions catch regressions.
---

# Review verification that assertions catch regressions

## What this skill does

Find actionable defects in verification that assertions catch regressions, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: surviving mutations are inspected before claiming coverage. Check whether existing guards prevent it. When reviewing a change, also check whether that change introduced the issue. Choose the observable contract and the lowest layer that can detect a broken result. Control time, randomness, and external state when relevant.

## Workflow

1. Establish the requested scope. If there is a change, identify its diff base; otherwise review current behavior without inventing a diff. Read relevant callers, contracts, and tests.
2. Trace verification that assertions catch regressions through a realistic normal case and a case involving changed branch and surviving mutant.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (surviving mutations are inspected before claiming coverage), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. State whether it was introduced by a change when that can be verified. Make no edits or remote comments on a review-only request.
