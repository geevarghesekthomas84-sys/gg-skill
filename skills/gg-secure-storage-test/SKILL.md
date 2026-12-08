---
name: gg-secure-storage-test
description: Use when adding or evaluating automated tests for mobile credential persistence.
---

# Test mobile credential persistence

Identify the public behavior of mobile credential persistence and the project's actual test runner. Build cases that can fail when this invariant breaks: credentials are not stored in ordinary preferences. Include logout reinstall and backup, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
