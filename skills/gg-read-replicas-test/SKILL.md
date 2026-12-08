---
name: gg-read-replicas-test
description: Use when adding or evaluating automated tests for replica-backed reads after writes.
---

# Test replica-backed reads after writes

Identify the public behavior of replica-backed reads after writes and the project's actual test runner. Build cases that can fail when this invariant breaks: read-after-write flows do not silently show stale state. Include replica lag and failover, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
