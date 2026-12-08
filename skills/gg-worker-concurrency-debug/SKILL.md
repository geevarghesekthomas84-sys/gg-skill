---
name: gg-worker-concurrency-debug
description: Use when diagnosing an error or regression in background worker throughput tuning.
---

# Debug background worker throughput tuning

Capture expected and actual behavior for background worker throughput tuning. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: parallelism does not exceed downstream capacity. Include burst queue and slow dependency in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
