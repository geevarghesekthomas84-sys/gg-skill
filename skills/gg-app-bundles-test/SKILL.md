---
name: gg-app-bundles-test
description: Use when adding or evaluating automated tests for mobile package size and delivery.
---

# Test mobile package size and delivery

Identify the public behavior of mobile package size and delivery and the project's actual test runner. Build cases that can fail when this invariant breaks: optional assets do not block first-use flow. Include fresh install and on-demand asset failure, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
