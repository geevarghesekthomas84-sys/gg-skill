---
name: gg-permissions-test
description: Use when adding or evaluating automated tests for camera location and notification permissions.
---

# Test camera location and notification permissions

Identify the public behavior of camera location and notification permissions and the project's actual test runner. Build cases that can fail when this invariant breaks: denial keeps the core task usable. Include denied limited and granted states, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
