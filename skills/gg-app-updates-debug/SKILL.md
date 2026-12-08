---
name: gg-app-updates-debug
description: Use when diagnosing an error or regression in migration across installed app versions.
---

# Debug migration across installed app versions

## What this skill does

Locate the first incorrect boundary in migration across installed app versions and fix it when the user requested a fix.

## How to think

Distinguish observed facts from hypotheses. A downstream error may be a symptom; find the first point where this rule stops holding: older on-device data opens after upgrade. Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.

## Workflow

1. Capture expected and actual behavior, the triggering input, versions, and a small reproducible case.
2. Trace the relevant value or state through migration across installed app versions. Compare a passing path with the failing path and inspect the first divergence.
3. Test the leading hypothesis with a focused observation; include version skip and rollback when it can discriminate causes. Avoid repeating an experiment that adds no evidence.
4. If fixing, change the cause at its owning boundary, add a regression check, and rerun the reproducer plus neighboring behavior.

## Done when

The evidence shows why the rule failed (older on-device data opens after upgrade) and whether the correction restores it.

## What to deliver

Explain the causal chain, correction or proposed correction, commands and results, and remaining uncertainty. Keep diagnosis-only work read-only.
