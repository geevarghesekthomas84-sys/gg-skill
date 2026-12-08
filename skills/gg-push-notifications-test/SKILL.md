---
name: gg-push-notifications-test
description: Use when adding or evaluating automated tests for push delivery and navigation.
---

# Test push delivery and navigation

Identify the public behavior of push delivery and navigation and the project's actual test runner. Build cases that can fail when this invariant breaks: duplicate pushes do not create duplicate actions. Include permission denied and repeated payload, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
