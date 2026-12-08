---
name: gg-drag-and-drop-debug
description: Use when diagnosing an error or regression in pointer and keyboard reordering.
---

# Debug pointer and keyboard reordering

## What this skill does

Locate the first incorrect boundary in pointer and keyboard reordering and fix it when the user requested a fix.

## How to think

Distinguish observed facts from hypotheses. A downstream error may be a symptom; find the first point where this rule stops holding: reordering remains possible without a pointer. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Capture expected and actual behavior, the triggering input, versions, and a small reproducible case.
2. Trace the relevant value or state through pointer and keyboard reordering. Compare a passing path with the failing path and inspect the first divergence.
3. Test the leading hypothesis with a focused observation; include keyboard move and canceled drag when it can discriminate causes. Avoid repeating an experiment that adds no evidence.
4. If fixing, change the cause at its owning boundary, add a regression check, and rerun the reproducer plus neighboring behavior.

## Done when

The evidence shows why the rule failed (reordering remains possible without a pointer) and whether the correction restores it.

## What to deliver

Explain the causal chain, correction or proposed correction, commands and results, and remaining uncertainty. Keep diagnosis-only work read-only.
