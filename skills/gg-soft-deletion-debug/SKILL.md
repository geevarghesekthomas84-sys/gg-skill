---
name: gg-soft-deletion-debug
description: Use when diagnosing an error or regression in logical deletion and restoration.
---

# Debug logical deletion and restoration

## What this skill does

Locate the first incorrect boundary in logical deletion and restoration and fix it when the user requested a fix.

## How to think

Distinguish observed facts from hypotheses. A downstream error may be a symptom; find the first point where this rule stops holding: deleted records stay excluded from ordinary reads. Trace the source of truth, transaction boundary, and readers of derived data. Consider partial failure and migration compatibility.

## Workflow

1. Capture expected and actual behavior, the triggering input, versions, and a small reproducible case.
2. Trace the relevant value or state through logical deletion and restoration. Compare a passing path with the failing path and inspect the first divergence.
3. Test the leading hypothesis with a focused observation; include restore and unique-key reuse when it can discriminate causes. Avoid repeating an experiment that adds no evidence.
4. If fixing, change the cause at its owning boundary, add a regression check, and rerun the reproducer plus neighboring behavior.

## Done when

The evidence shows why the rule failed (deleted records stay excluded from ordinary reads) and whether the correction restores it.

## What to deliver

Explain the causal chain, correction or proposed correction, commands and results, and remaining uncertainty. Keep diagnosis-only work read-only.
