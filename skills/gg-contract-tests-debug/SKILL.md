---
name: gg-contract-tests-debug
description: Use when diagnosing an error or regression in consumer and provider contracts.
---

# Debug consumer and provider contracts

## What this skill does

Locate the first incorrect boundary in consumer and provider contracts and fix it when the user requested a fix.

## How to think

Distinguish observed facts from hypotheses. A downstream error may be a symptom; find the first point where this rule stops holding: both sides agree on required fields and error behavior. Choose the observable contract and the lowest layer that can detect a broken result. Control time, randomness, and external state when relevant.

## Workflow

1. Capture expected and actual behavior, the triggering input, versions, and a small reproducible case.
2. Trace the relevant value or state through consumer and provider contracts. Compare a passing path with the failing path and inspect the first divergence.
3. Test the leading hypothesis with a focused observation; include old and new schema fixtures when it can discriminate causes. Avoid repeating an experiment that adds no evidence.
4. If fixing, change the cause at its owning boundary, add a regression check, and rerun the reproducer plus neighboring behavior.

## Done when

The evidence shows why the rule failed (both sides agree on required fields and error behavior) and whether the correction restores it.

## What to deliver

Explain the causal chain, correction or proposed correction, commands and results, and remaining uncertainty. Keep diagnosis-only work read-only.
