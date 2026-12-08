---
name: gg-battery-efficiency-review
description: Use for a read-only code review of changes to background work and battery use.
---

# Review background work and battery use

## What this skill does

Find actionable defects in changes to background work and battery use, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: background polling stops when no longer needed. Check whether the changed code introduced the issue and whether existing guards already prevent it. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Establish the diff base and scope; read the changed code and the callers, contracts, and tests needed to understand it.
2. Trace background work and battery use through a realistic normal case and a case involving foreground background transition.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (background polling stops when no longer needed), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. Make no edits or remote comments on a review-only request.
