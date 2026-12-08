---
name: gg-api-key-rotation-test
description: Use when adding or evaluating automated tests for service API credential rotation.
---

# Test service API credential rotation

Identify the public behavior of service API credential rotation and the project's actual test runner. Build cases that can fail when this invariant breaks: old and new keys overlap only for the planned window. Include rotation and revoked key, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
