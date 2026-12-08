---
name: gg-tool-calling-debug
description: Use when diagnosing an error or regression in agent tool selection and arguments.
---

# Debug agent tool selection and arguments

## What this skill does

Locate the first incorrect boundary in agent tool selection and arguments and fix it when the user requested a fix.

## How to think

Distinguish observed facts from hypotheses. A downstream error may be a symptom; find the first point where this rule stops holding: tool arguments satisfy schema and authorization before execution. Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.

## Workflow

1. Capture expected and actual behavior, the triggering input, versions, and a small reproducible case.
2. Trace the relevant value or state through agent tool selection and arguments. Compare a passing path with the failing path and inspect the first divergence.
3. Test the leading hypothesis with a focused observation; include invalid args and denied action when it can discriminate causes. Avoid repeating an experiment that adds no evidence.
4. If fixing, change the cause at its owning boundary, add a regression check, and rerun the reproducer plus neighboring behavior.

## Done when

The evidence shows why the rule failed (tool arguments satisfy schema and authorization before execution) and whether the correction restores it.

## What to deliver

Explain the causal chain, correction or proposed correction, commands and results, and remaining uncertainty. Keep diagnosis-only work read-only.
