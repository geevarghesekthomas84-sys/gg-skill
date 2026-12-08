---
name: gg-retrieval-grounding-review
description: Use for a read-only code review of changes to answers based on retrieved evidence.
---

# Review answers based on retrieved evidence

## What this skill does

Find actionable defects in changes to answers based on retrieved evidence, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: claims distinguish retrieved facts from model inference. Check whether the changed code introduced the issue and whether existing guards already prevent it. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Establish the diff base and scope; read the changed code and the callers, contracts, and tests needed to understand it.
2. Trace answers based on retrieved evidence through a realistic normal case and a case involving missing source and conflicting documents.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (claims distinguish retrieved facts from model inference), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. Make no edits or remote comments on a review-only request.
