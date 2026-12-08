---
name: gg-concurrent-tests-debug
description: Use when diagnosing an error or regression in race and interleaving regression tests.
---

# Debug race and interleaving regression tests

## What this skill does

Locate the first incorrect boundary in race and interleaving regression tests and fix it when the user requested a fix.

## How to think

Distinguish observed facts from hypotheses. A downstream error may be a symptom; find the first point where this rule stops holding: the test fails for the harmful interleaving. Choose the observable contract and the lowest layer that can detect a broken result. Control time, randomness, and external state when relevant.

## Workflow

1. Capture expected and actual behavior, the triggering input, versions, and a small reproducible case.
2. Trace the relevant value or state through race and interleaving regression tests. Compare a passing path with the failing path and inspect the first divergence.
3. Test the leading hypothesis with a focused observation; include parallel writes and lock contention when it can discriminate causes. Avoid repeating an experiment that adds no evidence.
4. If fixing, change the cause at its owning boundary, add a regression check, and rerun the reproducer plus neighboring behavior.

## Done when

The evidence shows why the rule failed (the test fails for the harmful interleaving) and whether the correction restores it.

## What to deliver

Explain the causal chain, correction or proposed correction, commands and results, and remaining uncertainty. Keep diagnosis-only work read-only.
