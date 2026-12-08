---
name: gg-import-pipelines-debug
description: Use when diagnosing an error or regression in CSV and JSON ingestion.
---

# Debug CSV and JSON ingestion

## What this skill does

Locate the first incorrect boundary in CSV and JSON ingestion and fix it when the user requested a fix.

## How to think

Distinguish observed facts from hypotheses. A downstream error may be a symptom; find the first point where this rule stops holding: bad rows are reported without corrupting accepted rows. Trace the source of truth, transaction boundary, and readers of derived data. Consider partial failure and migration compatibility.

## Workflow

1. Capture expected and actual behavior, the triggering input, versions, and a small reproducible case.
2. Trace the relevant value or state through CSV and JSON ingestion. Compare a passing path with the failing path and inspect the first divergence.
3. Test the leading hypothesis with a focused observation; include mixed valid and invalid batch when it can discriminate causes. Avoid repeating an experiment that adds no evidence.
4. If fixing, change the cause at its owning boundary, add a regression check, and rerun the reproducer plus neighboring behavior.

## Done when

The evidence shows why the rule failed (bad rows are reported without corrupting accepted rows) and whether the correction restores it.

## What to deliver

Explain the causal chain, correction or proposed correction, commands and results, and remaining uncertainty. Keep diagnosis-only work read-only.
