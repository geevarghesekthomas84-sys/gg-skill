---
name: gg-time-dependent-tests-test
description: Use when adding or evaluating automated tests for deterministic tests of clocks and schedules.
---

# Test deterministic tests of clocks and schedules

Identify the public behavior of deterministic tests of clocks and schedules and the project's actual test runner. Build cases that can fail when this invariant breaks: test results do not depend on wall-clock timing. Include DST boundary and delayed callback, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
