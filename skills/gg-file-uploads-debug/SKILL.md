---
name: gg-file-uploads-debug
description: Use when diagnosing an error or regression in streamed upload validation.
---

# Debug streamed upload validation

## What this skill does

Locate the first incorrect boundary in streamed upload validation and fix it when the user requested a fix.

## How to think

Distinguish observed facts from hypotheses. A downstream error may be a symptom; find the first point where this rule stops holding: untrusted filenames never determine filesystem paths. Follow the request from parsing through authorization and side effects to the response contract. Account for retries and old clients where relevant.

## Workflow

1. Capture expected and actual behavior, the triggering input, versions, and a small reproducible case.
2. Trace the relevant value or state through streamed upload validation. Compare a passing path with the failing path and inspect the first divergence.
3. Test the leading hypothesis with a focused observation; include oversized file and path-like name when it can discriminate causes. Avoid repeating an experiment that adds no evidence.
4. If fixing, change the cause at its owning boundary, add a regression check, and rerun the reproducer plus neighboring behavior.

## Done when

The evidence shows why the rule failed (untrusted filenames never determine filesystem paths) and whether the correction restores it.

## What to deliver

Explain the causal chain, correction or proposed correction, commands and results, and remaining uncertainty. Keep diagnosis-only work read-only.
