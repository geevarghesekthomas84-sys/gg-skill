---
name: gg-infrastructure-drift-test
description: Use when adding or evaluating automated tests for deployed infrastructure versus declared state.
---

# Test deployed infrastructure versus declared state

Identify the public behavior of deployed infrastructure versus declared state and the project's actual test runner. Build cases that can fail when this invariant breaks: unreviewed drift is detected before apply. Include manual change and plan output, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
