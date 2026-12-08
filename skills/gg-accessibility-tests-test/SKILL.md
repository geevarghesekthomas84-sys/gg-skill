---
name: gg-accessibility-tests-test
description: Use when adding or evaluating automated tests for automated and manual accessibility checks.
---

# Test automated and manual accessibility checks

Identify the public behavior of automated and manual accessibility checks and the project's actual test runner. Build cases that can fail when this invariant breaks: automation does not replace keyboard and screen reader review. Include focus and accessible name checks, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
