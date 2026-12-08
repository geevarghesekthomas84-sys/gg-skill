---
name: gg-configuration-ownership-test
description: Use when adding or evaluating automated tests for configuration defaults and precedence.
---

# Test configuration defaults and precedence

Identify the public behavior of configuration defaults and precedence and the project's actual test runner. Build cases that can fail when this invariant breaks: deployment overrides are visible and validated. Include missing value and conflicting source, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
