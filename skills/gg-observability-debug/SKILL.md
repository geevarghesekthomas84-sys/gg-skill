---
name: gg-observability-debug
description: Use when diagnosing an error or regression in logs metrics and traces for a service.
---

# Debug logs metrics and traces for a service

## What this skill does

Locate the first incorrect boundary in logs metrics and traces for a service and fix it when the user requested a fix.

## How to think

Distinguish observed facts from hypotheses. A downstream error may be a symptom; find the first point where this rule stops holding: a request can be followed without exposing private data. Separate desired state from observed production state. Prefer reversible changes and a concrete signal that users have recovered.

## Workflow

1. Capture expected and actual behavior, the triggering input, versions, and a small reproducible case.
2. Trace the relevant value or state through logs metrics and traces for a service. Compare a passing path with the failing path and inspect the first divergence.
3. Test the leading hypothesis with a focused observation; include trace across a failure when it can discriminate causes. Avoid repeating an experiment that adds no evidence.
4. If fixing, change the cause at its owning boundary, add a regression check, and rerun the reproducer plus neighboring behavior.

## Done when

The evidence shows why the rule failed (a request can be followed without exposing private data) and whether the correction restores it.

## What to deliver

Explain the causal chain, correction or proposed correction, commands and results, and remaining uncertainty. Keep diagnosis-only work read-only.
