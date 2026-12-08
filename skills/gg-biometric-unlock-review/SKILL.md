---
name: gg-biometric-unlock-review
description: Use for a read-only code review of changes to biometric access to local secrets.
---

# Review biometric access to local secrets

## What this skill does

Find actionable defects in changes to biometric access to local secrets, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: biometric failure never bypasses device authentication. Check whether the changed code introduced the issue and whether existing guards already prevent it. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Establish the diff base and scope; read the changed code and the callers, contracts, and tests needed to understand it.
2. Trace biometric access to local secrets through a realistic normal case and a case involving changed enrollment and canceled prompt.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (biometric failure never bypasses device authentication), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. Make no edits or remote comments on a review-only request.
