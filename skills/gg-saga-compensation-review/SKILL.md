---
name: gg-saga-compensation-review
description: Use for a read-only code review of changes to multi-step distributed transactions.
---

# Review multi-step distributed transactions

## What this skill does

Find actionable defects in changes to multi-step distributed transactions, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: partial completion has a defined recovery path. Check whether the changed code introduced the issue and whether existing guards already prevent it. Map owners, contracts, and failure boundaries before introducing an abstraction. Prefer evidence from callers over diagram-only reasoning.

## Workflow

1. Establish the diff base and scope; read the changed code and the callers, contracts, and tests needed to understand it.
2. Trace multi-step distributed transactions through a realistic normal case and a case involving failure after external side effect.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (partial completion has a defined recovery path), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. Make no edits or remote comments on a review-only request.
