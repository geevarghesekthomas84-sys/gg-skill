---
name: gg-empty-states-review
description: Use for a read-only code review of changes to useful empty search and collection screens.
---

# Review useful empty search and collection screens

## What this skill does

Find actionable defects in changes to useful empty search and collection screens, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: an empty result never masquerades as a loading failure. Check whether the changed code introduced the issue and whether existing guards already prevent it. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Establish the diff base and scope; read the changed code and the callers, contracts, and tests needed to understand it.
2. Trace useful empty search and collection screens through a realistic normal case and a case involving zero results and cleared filters.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (an empty result never masquerades as a loading failure), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. Make no edits or remote comments on a review-only request.
