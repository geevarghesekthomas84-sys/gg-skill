---
name: gg-concurrent-tests-test
description: Use when adding or evaluating automated tests for race and interleaving regression tests.
---

# Test race and interleaving regression tests

Identify the public behavior of race and interleaving regression tests and the project's actual test runner. Build cases that can fail when this invariant breaks: the test fails for the harmful interleaving. Include parallel writes and lock contention, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
