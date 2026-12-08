---
name: gg-date-inputs-debug
description: Use when diagnosing an error or regression in date and time entry across locales.
---

# Debug date and time entry across locales

## What this skill does

Locate the first incorrect boundary in date and time entry across locales and fix it when the user requested a fix.

## How to think

Distinguish observed facts from hypotheses. A downstream error may be a symptom; find the first point where this rule stops holding: stored instants and displayed local times remain distinguishable. Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.

## Workflow

1. Capture expected and actual behavior, the triggering input, versions, and a small reproducible case.
2. Trace the relevant value or state through date and time entry across locales. Compare a passing path with the failing path and inspect the first divergence.
3. Test the leading hypothesis with a focused observation; include DST boundary and invalid date when it can discriminate causes. Avoid repeating an experiment that adds no evidence.
4. If fixing, change the cause at its owning boundary, add a regression check, and rerun the reproducer plus neighboring behavior.

## Done when

The evidence shows why the rule failed (stored instants and displayed local times remain distinguishable) and whether the correction restores it.

## What to deliver

Explain the causal chain, correction or proposed correction, commands and results, and remaining uncertainty. Keep diagnosis-only work read-only.
