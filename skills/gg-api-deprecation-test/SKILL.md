---
name: gg-api-deprecation-test
description: Use when adding or evaluating automated tests for public endpoint retirement.
---

# Test public endpoint retirement

Identify the public behavior of public endpoint retirement and the project's actual test runner. Build cases that can fail when this invariant breaks: consumers have a verified migration path before removal. Include old client telemetry and sunset response, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
