---
name: gg-app-lifecycle-test
description: Use when adding or evaluating automated tests for pause resume and process restoration.
---

# Test pause resume and process restoration

Identify the public behavior of pause resume and process restoration and the project's actual test runner. Build cases that can fail when this invariant breaks: unsaved user state survives lifecycle interruption. Include background and process restart, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
