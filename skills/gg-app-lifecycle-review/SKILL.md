---
name: gg-app-lifecycle-review
description: Use for a read-only code review of changes to pause resume and process restoration.
---

# Review pause resume and process restoration

## What this skill does

Find actionable defects in changes to pause resume and process restoration, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: unsaved user state survives lifecycle interruption. Check whether the changed code introduced the issue and whether existing guards already prevent it. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Establish the diff base and scope; read the changed code and the callers, contracts, and tests needed to understand it.
2. Trace pause resume and process restoration through a realistic normal case and a case involving background and process restart.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (unsaved user state survives lifecycle interruption), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. Make no edits or remote comments on a review-only request.
