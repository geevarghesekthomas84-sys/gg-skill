---
name: gg-mutation-testing-test
description: Use when adding or evaluating automated tests for verification that assertions catch regressions.
---

# Test verification that assertions catch regressions

Identify the public behavior of verification that assertions catch regressions and the project's actual test runner. Build cases that can fail when this invariant breaks: surviving mutations are inspected before claiming coverage. Include changed branch and surviving mutant, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
