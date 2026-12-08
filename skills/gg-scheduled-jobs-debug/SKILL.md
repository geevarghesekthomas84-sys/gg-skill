---
name: gg-scheduled-jobs-debug
description: Use when diagnosing an error or regression in time-based background tasks.
---

# Debug time-based background tasks

## What this skill does

Locate the first incorrect boundary in time-based background tasks and fix it when the user requested a fix.

## How to think

Distinguish observed facts from hypotheses. A downstream error may be a symptom; find the first point where this rule stops holding: missed or repeated triggers do not corrupt state. Separate desired state from observed production state. Prefer reversible changes and a concrete signal that users have recovered.

## Workflow

1. Capture expected and actual behavior, the triggering input, versions, and a small reproducible case.
2. Trace the relevant value or state through time-based background tasks. Compare a passing path with the failing path and inspect the first divergence.
3. Test the leading hypothesis with a focused observation; include delayed and duplicate run when it can discriminate causes. Avoid repeating an experiment that adds no evidence.
4. If fixing, change the cause at its owning boundary, add a regression check, and rerun the reproducer plus neighboring behavior.

## Done when

The evidence shows why the rule failed (missed or repeated triggers do not corrupt state) and whether the correction restores it.

## What to deliver

Explain the causal chain, correction or proposed correction, commands and results, and remaining uncertainty. Keep diagnosis-only work read-only.
