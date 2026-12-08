---
name: gg-property-tests-test
description: Use when adding or evaluating automated tests for generated invariant checks.
---

# Test generated invariant checks

Identify the public behavior of generated invariant checks and the project's actual test runner. Build cases that can fail when this invariant breaks: generators include boundary and shrinking cases. Include seed replay of a failure, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
