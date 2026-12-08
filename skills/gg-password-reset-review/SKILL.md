---
name: gg-password-reset-review
description: Use for a read-only code review of changes to account recovery token flow.
---

# Review account recovery token flow

## What this skill does

Find actionable defects in changes to account recovery token flow, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: reset tokens are single-use and expire. Check whether the changed code introduced the issue and whether existing guards already prevent it. Identify the trusted actor, untrusted input, protected resource, and enforcement point. Check both a denied case and a legitimate case.

## Workflow

1. Establish the diff base and scope; read the changed code and the callers, contracts, and tests needed to understand it.
2. Trace account recovery token flow through a realistic normal case and a case involving consumed token and account enumeration.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (reset tokens are single-use and expire), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. Make no edits or remote comments on a review-only request.
