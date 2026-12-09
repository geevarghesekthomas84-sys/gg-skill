---
name: gg-battery-efficiency-review
description: Use for a read-only review of code or changes involving background work and battery use.
---

# Review background work and battery use

## What this skill does

Find actionable defects in background work and battery use, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: background polling stops when no longer needed. Check whether existing guards prevent it. When reviewing a change, also check whether that change introduced the issue. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Establish the requested scope. If there is a change, identify its diff base; otherwise review current behavior without inventing a diff. Read relevant callers, contracts, and tests.
2. Trace background work and battery use through a realistic normal case and a case involving foreground background transition.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (background polling stops when no longer needed), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. State whether it was introduced by a change when that can be verified. Make no edits or remote comments on a review-only request.
