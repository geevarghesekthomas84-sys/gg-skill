---
name: gg-schema-migrations-test
description: Use when adding or evaluating automated tests for backward-compatible database migrations.
---

# Test backward-compatible database migrations

Identify the public behavior of backward-compatible database migrations and the project's actual test runner. Build cases that can fail when this invariant breaks: old and new application versions coexist during rollout. Include mixed-version read and write, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
