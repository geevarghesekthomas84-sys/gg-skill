---
name: gg-soak-testing-review
description: Use for a read-only code review of changes to long-duration resource stability tests.
---

# Review long-duration resource stability tests

## What this skill does

Find actionable defects in changes to long-duration resource stability tests, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: resource usage returns to baseline after traffic stops. Check whether the changed code introduced the issue and whether existing guards already prevent it. Choose the observable contract and the lowest layer that can detect a broken result. Control time, randomness, and external state when relevant.

## Workflow

1. Establish the diff base and scope; read the changed code and the callers, contracts, and tests needed to understand it.
2. Trace long-duration resource stability tests through a realistic normal case and a case involving memory growth and connection leak.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (resource usage returns to baseline after traffic stops), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. Make no edits or remote comments on a review-only request.
