---
name: gg-performance-tests-test
description: Use when adding or evaluating automated tests for latency and throughput baselines.
---

# Test latency and throughput baselines

Identify the public behavior of latency and throughput baselines and the project's actual test runner. Build cases that can fail when this invariant breaks: benchmarks compare the same workload and environment. Include warmup and repeated samples, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
