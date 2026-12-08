---
name: gg-snapshot-testing-debug
description: Use when diagnosing an error or regression in maintained expected-output snapshots.
---

# Debug maintained expected-output snapshots

## What this skill does

Locate the first incorrect boundary in maintained expected-output snapshots and fix it when the user requested a fix.

## How to think

Distinguish observed facts from hypotheses. A downstream error may be a symptom; find the first point where this rule stops holding: snapshot updates are reviewed for behavioral changes. Choose the observable contract and the lowest layer that can detect a broken result. Control time, randomness, and external state when relevant.

## Workflow

1. Capture expected and actual behavior, the triggering input, versions, and a small reproducible case.
2. Trace the relevant value or state through maintained expected-output snapshots. Compare a passing path with the failing path and inspect the first divergence.
3. Test the leading hypothesis with a focused observation; include unexpected field and intentional update when it can discriminate causes. Avoid repeating an experiment that adds no evidence.
4. If fixing, change the cause at its owning boundary, add a regression check, and rerun the reproducer plus neighboring behavior.

## Done when

The evidence shows why the rule failed (snapshot updates are reviewed for behavioral changes) and whether the correction restores it.

## What to deliver

Explain the causal chain, correction or proposed correction, commands and results, and remaining uncertainty. Keep diagnosis-only work read-only.
