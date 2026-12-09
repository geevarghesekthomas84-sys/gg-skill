---
name: gg-optimistic-ui-review
description: Use for a read-only review of code or changes involving immediate UI updates before server confirmation.
---

# Review immediate UI updates before server confirmation

## What this skill does

Find actionable defects in immediate UI updates before server confirmation, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: a failed mutation restores the correct prior state. Check whether existing guards prevent it. When reviewing a change, also check whether that change introduced the issue. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Establish the requested scope. If there is a change, identify its diff base; otherwise review current behavior without inventing a diff. Read relevant callers, contracts, and tests.
2. Trace immediate UI updates before server confirmation through a realistic normal case and a case involving concurrent edits and rejected response.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (a failed mutation restores the correct prior state), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. State whether it was introduced by a change when that can be verified. Make no edits or remote comments on a review-only request.
