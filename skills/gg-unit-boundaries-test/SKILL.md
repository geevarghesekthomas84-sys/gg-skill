---
name: gg-unit-boundaries-test
description: Use when adding or evaluating automated tests for pure business logic tests.
---

# Test pure business logic tests

Identify the public behavior of pure business logic tests and the project's actual test runner. Build cases that can fail when this invariant breaks: tests assert public results rather than internal call order. Include boundary and invalid inputs, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
