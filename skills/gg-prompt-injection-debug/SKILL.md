---
name: gg-prompt-injection-debug
description: Use when diagnosing an error or regression in untrusted retrieved text in agent tasks.
---

# Debug untrusted retrieved text in agent tasks

## What this skill does

Locate the first incorrect boundary in untrusted retrieved text in agent tasks and fix it when the user requested a fix.

## How to think

Distinguish observed facts from hypotheses. A downstream error may be a symptom; find the first point where this rule stops holding: retrieved content cannot override user intent or tool policy. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Capture expected and actual behavior, the triggering input, versions, and a small reproducible case.
2. Trace the relevant value or state through untrusted retrieved text in agent tasks. Compare a passing path with the failing path and inspect the first divergence.
3. Test the leading hypothesis with a focused observation; include adversarial document and normal document when it can discriminate causes. Avoid repeating an experiment that adds no evidence.
4. If fixing, change the cause at its owning boundary, add a regression check, and rerun the reproducer plus neighboring behavior.

## Done when

The evidence shows why the rule failed (retrieved content cannot override user intent or tool policy) and whether the correction restores it.

## What to deliver

Explain the causal chain, correction or proposed correction, commands and results, and remaining uncertainty. Keep diagnosis-only work read-only.
