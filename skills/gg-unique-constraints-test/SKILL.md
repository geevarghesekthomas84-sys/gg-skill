---
name: gg-unique-constraints-test
description: Use when adding or evaluating automated tests for database uniqueness for business keys.
---

# Test database uniqueness for business keys

Identify the public behavior of database uniqueness for business keys and the project's actual test runner. Build cases that can fail when this invariant breaks: concurrent writers cannot create duplicate logical records. Include parallel create attempts, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
