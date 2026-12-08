---
name: gg-hallucination-checks-debug
description: Use when diagnosing an error or regression in verification of generated factual claims.
---

# Debug verification of generated factual claims

## What this skill does

Locate the first incorrect boundary in verification of generated factual claims and fix it when the user requested a fix.

## How to think

Distinguish observed facts from hypotheses. A downstream error may be a symptom; find the first point where this rule stops holding: unsupported claims are flagged before publication. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Capture expected and actual behavior, the triggering input, versions, and a small reproducible case.
2. Trace the relevant value or state through verification of generated factual claims. Compare a passing path with the failing path and inspect the first divergence.
3. Test the leading hypothesis with a focused observation; include missing citation and contradicted source when it can discriminate causes. Avoid repeating an experiment that adds no evidence.
4. If fixing, change the cause at its owning boundary, add a regression check, and rerun the reproducer plus neighboring behavior.

## Done when

The evidence shows why the rule failed (unsupported claims are flagged before publication) and whether the correction restores it.

## What to deliver

Explain the causal chain, correction or proposed correction, commands and results, and remaining uncertainty. Keep diagnosis-only work read-only.
