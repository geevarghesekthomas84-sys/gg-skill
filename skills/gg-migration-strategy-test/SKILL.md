---
name: gg-migration-strategy-test
description: Use when adding or evaluating automated tests for incremental replacement of legacy code.
---

# Test incremental replacement of legacy code

Identify the public behavior of incremental replacement of legacy code and the project's actual test runner. Build cases that can fail when this invariant breaks: old and new paths agree while traffic shifts. Include shadow comparison and rollback, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
