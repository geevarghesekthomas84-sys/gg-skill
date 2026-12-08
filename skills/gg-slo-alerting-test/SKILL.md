---
name: gg-slo-alerting-test
description: Use when adding or evaluating automated tests for user-facing service level alerts.
---

# Test user-facing service level alerts

Identify the public behavior of user-facing service level alerts and the project's actual test runner. Build cases that can fail when this invariant breaks: alerts trigger on sustained user impact rather than noise. Include burn-rate window and recovery, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
