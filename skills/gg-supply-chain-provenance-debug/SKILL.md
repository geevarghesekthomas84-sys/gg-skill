---
name: gg-supply-chain-provenance-debug
description: Use when diagnosing an error or regression in artifact origin and build attestations.
---

# Debug artifact origin and build attestations

## What this skill does

Locate the first incorrect boundary in artifact origin and build attestations and fix it when the user requested a fix.

## How to think

Distinguish observed facts from hypotheses. A downstream error may be a symptom; find the first point where this rule stops holding: published artifact traces to the reviewed source commit. Identify the trusted actor, untrusted input, protected resource, and enforcement point. Check both a denied case and a legitimate case.

## Workflow

1. Capture expected and actual behavior, the triggering input, versions, and a small reproducible case.
2. Trace the relevant value or state through artifact origin and build attestations. Compare a passing path with the failing path and inspect the first divergence.
3. Test the leading hypothesis with a focused observation; include mismatched digest and unsigned artifact when it can discriminate causes. Avoid repeating an experiment that adds no evidence.
4. If fixing, change the cause at its owning boundary, add a regression check, and rerun the reproducer plus neighboring behavior.

## Done when

The evidence shows why the rule failed (published artifact traces to the reviewed source commit) and whether the correction restores it.

## What to deliver

Explain the causal chain, correction or proposed correction, commands and results, and remaining uncertainty. Keep diagnosis-only work read-only.
