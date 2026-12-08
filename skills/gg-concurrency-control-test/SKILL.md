---
name: gg-concurrency-control-test
description: Use when adding or evaluating automated tests for concurrent updates to shared state.
---

# Test concurrent updates to shared state

Identify the public behavior of concurrent updates to shared state and the project's actual test runner. Build cases that can fail when this invariant breaks: lost updates are detected or prevented. Include parallel update collision, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
