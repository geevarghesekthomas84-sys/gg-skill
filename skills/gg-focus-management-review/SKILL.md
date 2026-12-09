---
name: gg-focus-management-review
description: Use for a read-only review of code or changes involving focus after dialogs and route changes.
---

# Review focus after dialogs and route changes

## What this skill does

Find actionable defects in focus after dialogs and route changes, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: focus returns to the invoking control when a dialog closes. Check whether existing guards prevent it. When reviewing a change, also check whether that change introduced the issue. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Establish the requested scope. If there is a change, identify its diff base; otherwise review current behavior without inventing a diff. Read relevant callers, contracts, and tests.
2. Trace focus after dialogs and route changes through a realistic normal case and a case involving open close and Escape paths.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (focus returns to the invoking control when a dialog closes), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. State whether it was introduced by a change when that can be verified. Make no edits or remote comments on a review-only request.
