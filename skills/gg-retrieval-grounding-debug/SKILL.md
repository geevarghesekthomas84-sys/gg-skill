---
name: gg-retrieval-grounding-debug
description: Use when diagnosing an error or regression in answers based on retrieved evidence.
---

# Debug answers based on retrieved evidence

## What this skill does

Locate the first incorrect boundary in answers based on retrieved evidence and fix it when the user requested a fix.

## How to think

Distinguish observed facts from hypotheses. A downstream error may be a symptom; find the first point where this rule stops holding: claims distinguish retrieved facts from model inference. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Capture expected and actual behavior, the triggering input, versions, and a small reproducible case.
2. Trace the relevant value or state through answers based on retrieved evidence. Compare a passing path with the failing path and inspect the first divergence.
3. Test the leading hypothesis with a focused observation; include missing source and conflicting documents when it can discriminate causes. Avoid repeating an experiment that adds no evidence.
4. If fixing, change the cause at its owning boundary, add a regression check, and rerun the reproducer plus neighboring behavior.

## Done when

The evidence shows why the rule failed (claims distinguish retrieved facts from model inference) and whether the correction restores it.

## What to deliver

Explain the causal chain, correction or proposed correction, commands and results, and remaining uncertainty. Keep diagnosis-only work read-only.
