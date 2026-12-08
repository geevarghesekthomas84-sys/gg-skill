---
name: gg-secrets-rotation-test
description: Use when adding or evaluating automated tests for production credential rollover.
---

# Test production credential rollover

Identify the public behavior of production credential rollover and the project's actual test runner. Build cases that can fail when this invariant breaks: rotation does not require downtime or expose old secrets. Include dual-key window and rollback, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
