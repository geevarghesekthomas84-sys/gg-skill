---
name: gg-performance-tests-review
description: Use for a read-only code review of changes to latency and throughput baselines.
---

# Review latency and throughput baselines

Establish the diff base and trace changed code for latency and throughput baselines through callers and tests. Look for a concrete input or state that violates this invariant: benchmarks compare the same workload and environment. Verify that existing guards do not already handle it.

Prioritize findings that affect warmup and repeated samples. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
