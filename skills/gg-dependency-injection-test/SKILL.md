---
name: gg-dependency-injection-test
description: Use when adding or evaluating automated tests for replaceable external dependencies.
---

# Test replaceable external dependencies

Identify the public behavior of replaceable external dependencies and the project's actual test runner. Build cases that can fail when this invariant breaks: production wiring and test wiring share one contract. Include startup and fake implementation, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
