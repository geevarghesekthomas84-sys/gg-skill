---
name: gg-module-boundaries-test
description: Use when adding or evaluating automated tests for dependency boundaries between modules.
---

# Test dependency boundaries between modules

Identify the public behavior of dependency boundaries between modules and the project's actual test runner. Build cases that can fail when this invariant breaks: business logic does not depend on transport details. Include dependency graph and focused import test, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
