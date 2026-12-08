---
name: gg-pagination-debug
description: Use when diagnosing an error or regression in cursor pagination of changing collections.
---

# Debug cursor pagination of changing collections

## What this skill does

Locate the first incorrect boundary in cursor pagination of changing collections and fix it when the user requested a fix.

## How to think

Distinguish observed facts from hypotheses. A downstream error may be a symptom; find the first point where this rule stops holding: items are not silently skipped or repeated across pages. Follow the request from parsing through authorization and side effects to the response contract. Account for retries and old clients where relevant.

## Workflow

1. Capture expected and actual behavior, the triggering input, versions, and a small reproducible case.
2. Trace the relevant value or state through cursor pagination of changing collections. Compare a passing path with the failing path and inspect the first divergence.
3. Test the leading hypothesis with a focused observation; include insert between page requests when it can discriminate causes. Avoid repeating an experiment that adds no evidence.
4. If fixing, change the cause at its owning boundary, add a regression check, and rerun the reproducer plus neighboring behavior.

## Done when

The evidence shows why the rule failed (items are not silently skipped or repeated across pages) and whether the correction restores it.

## What to deliver

Explain the causal chain, correction or proposed correction, commands and results, and remaining uncertainty. Keep diagnosis-only work read-only.
