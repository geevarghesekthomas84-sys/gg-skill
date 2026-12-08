---
name: gg-service-boundaries-test
description: Use when adding or evaluating automated tests for service decomposition decisions.
---

# Test service decomposition decisions

Identify the public behavior of service decomposition decisions and the project's actual test runner. Build cases that can fail when this invariant breaks: a split has a clear owner for transactions and failures. Include cross-service failure scenario, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
