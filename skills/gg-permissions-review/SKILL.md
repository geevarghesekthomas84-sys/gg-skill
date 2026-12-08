---
name: gg-permissions-review
description: Use for a read-only code review of changes to camera location and notification permissions.
---

# Review camera location and notification permissions

## What this skill does

Find actionable defects in changes to camera location and notification permissions, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: denial keeps the core task usable. Check whether the changed code introduced the issue and whether existing guards already prevent it. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Establish the diff base and scope; read the changed code and the callers, contracts, and tests needed to understand it.
2. Trace camera location and notification permissions through a realistic normal case and a case involving denied limited and granted states.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (denial keeps the core task usable), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. Make no edits or remote comments on a review-only request.
