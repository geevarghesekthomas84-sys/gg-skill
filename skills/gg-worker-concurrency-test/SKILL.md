---
name: gg-worker-concurrency-test
description: Use when adding or evaluating automated tests for background worker throughput tuning.
---

# Test background worker throughput tuning

Identify the public behavior of background worker throughput tuning and the project's actual test runner. Build cases that can fail when this invariant breaks: parallelism does not exceed downstream capacity. Include burst queue and slow dependency, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
