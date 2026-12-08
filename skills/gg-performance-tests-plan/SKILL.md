---
name: gg-performance-tests-plan
description: Use when the user requests a design or implementation plan for latency and throughput baselines.
---

# Plan latency and throughput baselines

Inspect the existing entry points, contracts, and tests for latency and throughput baselines. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: benchmarks compare the same workload and environment. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include warmup and repeated samples. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
