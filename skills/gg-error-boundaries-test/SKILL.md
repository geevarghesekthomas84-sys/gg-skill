---
name: gg-error-boundaries-test
description: Use when adding or evaluating automated tests for component failures and recovery UI.
---

# Test component failures and recovery UI

Identify the public behavior of component failures and recovery UI and the project's actual test runner. Build cases that can fail when this invariant breaks: an error in one region does not erase unrelated work. Include throwing child and retry, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
