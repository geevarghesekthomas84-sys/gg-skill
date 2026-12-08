---
name: gg-flaky-tests-review
description: Use for a read-only code review of changes to nondeterministic test diagnosis.
---

# Review nondeterministic test diagnosis

## What this skill does

Find actionable defects in changes to nondeterministic test diagnosis, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: retries do not hide the underlying race. Check whether the changed code introduced the issue and whether existing guards already prevent it. Choose the observable contract and the lowest layer that can detect a broken result. Control time, randomness, and external state when relevant.

## Workflow

1. Establish the diff base and scope; read the changed code and the callers, contracts, and tests needed to understand it.
2. Trace nondeterministic test diagnosis through a realistic normal case and a case involving seed time and scheduling isolation.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (retries do not hide the underlying race), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. Make no edits or remote comments on a review-only request.
