---
name: gg-test-data-factories-test
description: Use when adding or evaluating automated tests for maintainable realistic test data.
---

# Test maintainable realistic test data

Identify the public behavior of maintainable realistic test data and the project's actual test runner. Build cases that can fail when this invariant breaks: factories keep valid defaults while exposing meaningful overrides. Include minimal record and edge override, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
