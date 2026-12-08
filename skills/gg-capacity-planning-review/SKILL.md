---
name: gg-capacity-planning-review
description: Use for a read-only code review of changes to resource sizing for expected traffic.
---

# Review resource sizing for expected traffic

## What this skill does

Find actionable defects in changes to resource sizing for expected traffic, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: capacity estimates include peak load and failure headroom. Check whether the changed code introduced the issue and whether existing guards already prevent it. Separate desired state from observed production state. Prefer reversible changes and a concrete signal that users have recovered.

## Workflow

1. Establish the diff base and scope; read the changed code and the callers, contracts, and tests needed to understand it.
2. Trace resource sizing for expected traffic through a realistic normal case and a case involving peak replay and single-node loss.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (capacity estimates include peak load and failure headroom), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. Make no edits or remote comments on a review-only request.
