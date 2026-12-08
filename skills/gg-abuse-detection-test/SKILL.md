---
name: gg-abuse-detection-test
description: Use when adding or evaluating automated tests for identifying abusive account activity.
---

# Test identifying abusive account activity

Identify the public behavior of identifying abusive account activity and the project's actual test runner. Build cases that can fail when this invariant breaks: legitimate bursts remain distinguishable from sustained abuse. Include burst and distributed attempts, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
