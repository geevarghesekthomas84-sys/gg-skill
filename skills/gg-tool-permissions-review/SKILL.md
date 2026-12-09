---
name: gg-tool-permissions-review
description: Use for a read-only review of code or changes involving approval boundaries for agent actions.
---

# Review approval boundaries for agent actions

## What this skill does

Find actionable defects in approval boundaries for agent actions, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: tool calls execute only within granted scope. Check whether existing guards prevent it. When reviewing a change, also check whether that change introduced the issue. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Establish the requested scope. If there is a change, identify its diff base; otherwise review current behavior without inventing a diff. Read relevant callers, contracts, and tests.
2. Trace approval boundaries for agent actions through a realistic normal case and a case involving read-only task and denied write.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (tool calls execute only within granted scope), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. State whether it was introduced by a change when that can be verified. Make no edits or remote comments on a review-only request.
