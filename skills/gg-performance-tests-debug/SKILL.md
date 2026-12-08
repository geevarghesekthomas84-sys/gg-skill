---
name: gg-performance-tests-debug
description: Use when diagnosing an error or regression in latency and throughput baselines.
---

# Debug latency and throughput baselines

Capture expected and actual behavior for latency and throughput baselines. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: benchmarks compare the same workload and environment. Include warmup and repeated samples in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
