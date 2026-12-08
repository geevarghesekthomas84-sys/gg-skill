---
name: gg-search-suggestions-debug
description: Use when diagnosing an error or regression in asynchronous search suggestions.
---

# Debug asynchronous search suggestions

## What this skill does

Locate the first incorrect boundary in asynchronous search suggestions and fix it when the user requested a fix.

## How to think

Distinguish observed facts from hypotheses. A downstream error may be a symptom; find the first point where this rule stops holding: late responses cannot replace newer query results. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Capture expected and actual behavior, the triggering input, versions, and a small reproducible case.
2. Trace the relevant value or state through asynchronous search suggestions. Compare a passing path with the failing path and inspect the first divergence.
3. Test the leading hypothesis with a focused observation; include out-of-order responses and empty query when it can discriminate causes. Avoid repeating an experiment that adds no evidence.
4. If fixing, change the cause at its owning boundary, add a regression check, and rerun the reproducer plus neighboring behavior.

## Done when

The evidence shows why the rule failed (late responses cannot replace newer query results) and whether the correction restores it.

## What to deliver

Explain the causal chain, correction or proposed correction, commands and results, and remaining uncertainty. Keep diagnosis-only work read-only.
