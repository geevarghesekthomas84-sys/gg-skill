---
name: gg-context-budget-review
description: Use for a read-only code review of changes to selection of relevant context for a task.
---

# Review selection of relevant context for a task

## What this skill does

Find actionable defects in changes to selection of relevant context for a task, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: critical instructions and evidence survive truncation. Check whether the changed code introduced the issue and whether existing guards already prevent it. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Establish the diff base and scope; read the changed code and the callers, contracts, and tests needed to understand it.
2. Trace selection of relevant context for a task through a realistic normal case and a case involving long history and large attachment.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (critical instructions and evidence survive truncation), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. Make no edits or remote comments on a review-only request.
