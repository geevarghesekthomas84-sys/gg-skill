---
name: gg-widget-updates-test
description: Use when adding or evaluating automated tests for home-screen widget refresh and actions.
---

# Test home-screen widget refresh and actions

Identify the public behavior of home-screen widget refresh and actions and the project's actual test runner. Build cases that can fail when this invariant breaks: stale widget data cannot trigger an invalid action. Include app logout and delayed refresh, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
