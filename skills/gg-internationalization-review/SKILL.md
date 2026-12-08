---
name: gg-internationalization-review
description: Use for a read-only code review of changes to translated interface strings and plural rules.
---

# Review translated interface strings and plural rules

## What this skill does

Find actionable defects in changes to translated interface strings and plural rules, with evidence rather than speculative warnings.

## How to think

Ask what concrete input or state could break this rule: missing translations never hide required actions. Check whether the changed code introduced the issue and whether existing guards already prevent it. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Establish the diff base and scope; read the changed code and the callers, contracts, and tests needed to understand it.
2. Trace translated interface strings and plural rules through a realistic normal case and a case involving plural counts and fallback locale.
3. For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.
4. Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.

## Done when

Each finding shows a specific way to break the rule (missing translations never hide required actions), or the review states what it could not verify.

## What to deliver

Give location, trigger, consequence, severity, and correction direction for each finding. Make no edits or remote comments on a review-only request.
