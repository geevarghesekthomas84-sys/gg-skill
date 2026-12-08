---
name: gg-mobile-device-matrix-test
description: Use when adding or evaluating automated tests for tests across device capabilities.
---

# Test tests across device capabilities

Identify the public behavior of tests across device capabilities and the project's actual test runner. Build cases that can fail when this invariant breaks: critical flows work on the minimum supported device. Include low memory and denied permission, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
