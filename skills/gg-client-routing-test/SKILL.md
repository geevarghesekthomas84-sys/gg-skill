---
name: gg-client-routing-test
description: Use when adding or evaluating automated tests for navigation and deep links.
---

# Test navigation and deep links

Identify the public behavior of navigation and deep links and the project's actual test runner. Build cases that can fail when this invariant breaks: refreshing a deep link restores the intended page. Include direct URL and back navigation, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
