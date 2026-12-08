---
name: gg-app-updates-test
description: Use when adding or evaluating automated tests for migration across installed app versions.
---

# Test migration across installed app versions

Identify the public behavior of migration across installed app versions and the project's actual test runner. Build cases that can fail when this invariant breaks: older on-device data opens after upgrade. Include version skip and rollback, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
