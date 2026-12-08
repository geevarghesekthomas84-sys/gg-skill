---
name: gg-local-database-migrations-test
description: Use when adding or evaluating automated tests for on-device schema upgrades.
---

# Test on-device schema upgrades

Identify the public behavior of on-device schema upgrades and the project's actual test runner. Build cases that can fail when this invariant breaks: failed migration leaves recoverable user data. Include low storage and interrupted upgrade, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
