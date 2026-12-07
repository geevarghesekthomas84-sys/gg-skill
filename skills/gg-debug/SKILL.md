---
name: gg-debug
description: Investigate a reproducible failure, trace its cause, and verify a requested fix. Use for errors, regressions, incorrect output, or intermittent behavior with available evidence.
---

# Diagnose from evidence

Capture expected versus actual behavior, the triggering input, relevant versions,
and the smallest reproducible command or interaction. If reproduction requires a
service or credential that is unavailable, identify the missing observation and
use local fixtures or existing logs without claiming the live failure was reproduced.

Trace the failing value from its source to the first incorrect transformation.
Rank a small set of hypotheses and choose observations that distinguish them.
Change one variable per experiment. Stop repeating an experiment when it adds no
new evidence; use a different boundary or instrumentation point.

For a diagnosis-only request, report the cause and proposed correction. When a fix
is requested, make the narrow correction, add a regression check where practical,
and rerun both the reproducer and nearby behavior. Remove temporary instrumentation.

Explain the causal chain, the corrected behavior, and what remains uncertain.
Keep guesses clearly separate from observed facts.
