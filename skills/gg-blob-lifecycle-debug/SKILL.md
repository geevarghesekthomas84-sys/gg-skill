---
name: gg-blob-lifecycle-debug
description: Use when diagnosing an error or regression in object storage references and cleanup.
---

# Debug object storage references and cleanup

## What this skill does

Locate the first incorrect boundary in object storage references and cleanup and fix it when the user requested a fix.

## How to think

Distinguish observed facts from hypotheses. A downstream error may be a symptom; find the first point where this rule stops holding: cleanup never deletes a blob still referenced by a record. Trace the source of truth, transaction boundary, and readers of derived data. Consider partial failure and migration compatibility.

## Workflow

1. Capture expected and actual behavior, the triggering input, versions, and a small reproducible case.
2. Trace the relevant value or state through object storage references and cleanup. Compare a passing path with the failing path and inspect the first divergence.
3. Test the leading hypothesis with a focused observation; include concurrent detach and retry when it can discriminate causes. Avoid repeating an experiment that adds no evidence.
4. If fixing, change the cause at its owning boundary, add a regression check, and rerun the reproducer plus neighboring behavior.

## Done when

The evidence shows why the rule failed (cleanup never deletes a blob still referenced by a record) and whether the correction restores it.

## What to deliver

Explain the causal chain, correction or proposed correction, commands and results, and remaining uncertainty. Keep diagnosis-only work read-only.
