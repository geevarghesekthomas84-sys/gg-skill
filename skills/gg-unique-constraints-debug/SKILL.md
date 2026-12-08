---
name: gg-unique-constraints-debug
description: Use when diagnosing an error or regression in database uniqueness for business keys.
---

# Debug database uniqueness for business keys

## What this skill does

Locate the first incorrect boundary in database uniqueness for business keys and fix it when the user requested a fix.

## How to think

Distinguish observed facts from hypotheses. A downstream error may be a symptom; find the first point where this rule stops holding: concurrent writers cannot create duplicate logical records. Trace the source of truth, transaction boundary, and readers of derived data. Consider partial failure and migration compatibility.

## Workflow

1. Capture expected and actual behavior, the triggering input, versions, and a small reproducible case.
2. Trace the relevant value or state through database uniqueness for business keys. Compare a passing path with the failing path and inspect the first divergence.
3. Test the leading hypothesis with a focused observation; include parallel create attempts when it can discriminate causes. Avoid repeating an experiment that adds no evidence.
4. If fixing, change the cause at its owning boundary, add a regression check, and rerun the reproducer plus neighboring behavior.

## Done when

The evidence shows why the rule failed (concurrent writers cannot create duplicate logical records) and whether the correction restores it.

## What to deliver

Explain the causal chain, correction or proposed correction, commands and results, and remaining uncertainty. Keep diagnosis-only work read-only.
