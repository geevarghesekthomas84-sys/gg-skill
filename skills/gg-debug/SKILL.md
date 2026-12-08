---
name: gg-debug
description: Investigate a reproducible failure, trace its cause, and verify a requested fix. Use for errors, regressions, incorrect output, or intermittent behavior with available evidence.
---

# Diagnose from evidence

## What this skill does

Find the cause of a failure and verify a fix when the user requested one.

## How to think

Separate observed facts from hypotheses. A visible error may be downstream of the
first incorrect state. Choose experiments that distinguish causes, changing one
variable at a time.

## Workflow

1. Record expected and actual behavior, trigger, relevant versions, and the
   smallest reproducible command or interaction.
2. Trace the failing value from its source through the first incorrect boundary.
   Compare a passing case when available.
3. Test the leading hypothesis with a focused observation. If a service or
   credential is unavailable, use local evidence without claiming a live repro.
4. For a requested fix, correct the owning boundary, add a regression check where
   practical, rerun the reproducer and nearby behavior, and remove instrumentation.

## Done when

Explain the causal chain, the correction or proposed correction, observed results,
and remaining uncertainty. Keep diagnosis-only work read-only.
