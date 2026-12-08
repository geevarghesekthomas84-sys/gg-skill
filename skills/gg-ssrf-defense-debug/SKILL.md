---
name: gg-ssrf-defense-debug
description: Use when diagnosing an error or regression in server-side URL fetching.
---

# Debug server-side URL fetching

## What this skill does

Locate the first incorrect boundary in server-side URL fetching and fix it when the user requested a fix.

## How to think

Distinguish observed facts from hypotheses. A downstream error may be a symptom; find the first point where this rule stops holding: untrusted URLs cannot reach private addresses or metadata services. Identify the trusted actor, untrusted input, protected resource, and enforcement point. Check both a denied case and a legitimate case.

## Workflow

1. Capture expected and actual behavior, the triggering input, versions, and a small reproducible case.
2. Trace the relevant value or state through server-side URL fetching. Compare a passing path with the failing path and inspect the first divergence.
3. Test the leading hypothesis with a focused observation; include redirect and DNS changes when it can discriminate causes. Avoid repeating an experiment that adds no evidence.
4. If fixing, change the cause at its owning boundary, add a regression check, and rerun the reproducer plus neighboring behavior.

## Done when

The evidence shows why the rule failed (untrusted URLs cannot reach private addresses or metadata services) and whether the correction restores it.

## What to deliver

Explain the causal chain, correction or proposed correction, commands and results, and remaining uncertainty. Keep diagnosis-only work read-only.
