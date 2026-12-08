---
name: gg-theme-switching-debug
description: Use when diagnosing an error or regression in light dark and high-contrast themes.
---

# Debug light dark and high-contrast themes

## What this skill does

Locate the first incorrect boundary in light dark and high-contrast themes and fix it when the user requested a fix.

## How to think

Distinguish observed facts from hypotheses. A downstream error may be a symptom; find the first point where this rule stops holding: stored theme choice does not cause unreadable content. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Capture expected and actual behavior, the triggering input, versions, and a small reproducible case.
2. Trace the relevant value or state through light dark and high-contrast themes. Compare a passing path with the failing path and inspect the first divergence.
3. Test the leading hypothesis with a focused observation; include first paint and system preference change when it can discriminate causes. Avoid repeating an experiment that adds no evidence.
4. If fixing, change the cause at its owning boundary, add a regression check, and rerun the reproducer plus neighboring behavior.

## Done when

The evidence shows why the rule failed (stored theme choice does not cause unreadable content) and whether the correction restores it.

## What to deliver

Explain the causal chain, correction or proposed correction, commands and results, and remaining uncertainty. Keep diagnosis-only work read-only.
