---
name: gg-supply-chain-provenance-review
description: Use for a read-only code review of changes to artifact origin and build attestations.
---

# Review artifact origin and build attestations

## What this skill does

Find actionable defects in changes to artifact origin and build attestations, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: published artifact traces to the reviewed source commit. Check whether the changed code introduced the issue and whether existing guards already prevent it. Identify the trusted actor, untrusted input, protected resource, and enforcement point. Check both a denied case and a legitimate case.

## Workflow

1. Establish the diff base and scope; read the changed code and the callers, contracts, and tests needed to understand it.
2. Trace artifact origin and build attestations through a realistic normal case and a case involving mismatched digest and unsigned artifact.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (published artifact traces to the reviewed source commit), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. Make no edits or remote comments on a review-only request.
