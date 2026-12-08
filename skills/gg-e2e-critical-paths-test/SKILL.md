---
name: gg-e2e-critical-paths-test
description: Use when adding or evaluating automated tests for end-to-end user journeys.
---

# Test end-to-end user journeys

Identify the public behavior of end-to-end user journeys and the project's actual test runner. Build cases that can fail when this invariant breaks: a test fails when the visible workflow fails. Include complete journey and failure step, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
