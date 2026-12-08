---
name: gg-soak-testing-test
description: Use when adding or evaluating automated tests for long-duration resource stability tests.
---

# Test long-duration resource stability tests

Identify the public behavior of long-duration resource stability tests and the project's actual test runner. Build cases that can fail when this invariant breaks: resource usage returns to baseline after traffic stops. Include memory growth and connection leak, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
