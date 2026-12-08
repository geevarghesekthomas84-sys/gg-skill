---
name: gg-integration-fixtures-test
description: Use when adding or evaluating automated tests for isolated database and service fixtures.
---

# Test isolated database and service fixtures

Identify the public behavior of isolated database and service fixtures and the project's actual test runner. Build cases that can fail when this invariant breaks: each test starts without state from another test. Include reordered test execution, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
