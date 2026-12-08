---
name: gg-rollback-plan-test
description: Use when adding or evaluating automated tests for reversible deployment changes.
---

# Test reversible deployment changes

Identify the public behavior of reversible deployment changes and the project's actual test runner. Build cases that can fail when this invariant breaks: rollback remains possible after schema and code changes. Include rehearse previous release, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
