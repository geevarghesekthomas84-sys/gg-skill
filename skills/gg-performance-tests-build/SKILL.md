---
name: gg-performance-tests-build
description: Use when implementing a requested change to latency and throughput baselines.
---

# Build latency and throughput baselines

Trace the current path for latency and throughput baselines from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: benchmarks compare the same workload and environment.

Cover the relevant normal and failure paths, including warmup and repeated samples. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
