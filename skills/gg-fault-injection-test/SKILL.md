---
name: gg-fault-injection-test
description: Use when adding or evaluating automated tests for controlled dependency failure tests.
---

# Test controlled dependency failure tests

Identify the public behavior of controlled dependency failure tests and the project's actual test runner. Build cases that can fail when this invariant breaks: failure injection cannot affect unrelated test runs. Include timeout and partial response, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
