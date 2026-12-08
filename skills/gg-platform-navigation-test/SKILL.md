---
name: gg-platform-navigation-test
description: Use when adding or evaluating automated tests for back gestures and navigation stacks.
---

# Test back gestures and navigation stacks

Identify the public behavior of back gestures and navigation stacks and the project's actual test runner. Build cases that can fail when this invariant breaks: back navigation returns to the expected task state. Include deep link and repeated back, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
