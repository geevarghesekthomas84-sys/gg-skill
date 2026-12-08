---
name: gg-background-sync-debug
description: Use when diagnosing an error or regression in mobile synchronization under OS scheduling.
---

# Debug mobile synchronization under OS scheduling

## What this skill does

Locate the first incorrect boundary in mobile synchronization under OS scheduling and fix it when the user requested a fix.

## How to think

Distinguish observed facts from hypotheses. A downstream error may be a symptom; find the first point where this rule stops holding: interrupted sync resumes without duplicate mutation. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Capture expected and actual behavior, the triggering input, versions, and a small reproducible case.
2. Trace the relevant value or state through mobile synchronization under OS scheduling. Compare a passing path with the failing path and inspect the first divergence.
3. Test the leading hypothesis with a focused observation; include app kill and reconnect when it can discriminate causes. Avoid repeating an experiment that adds no evidence.
4. If fixing, change the cause at its owning boundary, add a regression check, and rerun the reproducer plus neighboring behavior.

## Done when

The evidence shows why the rule failed (interrupted sync resumes without duplicate mutation) and whether the correction restores it.

## What to deliver

Explain the causal chain, correction or proposed correction, commands and results, and remaining uncertainty. Keep diagnosis-only work read-only.
