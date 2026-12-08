---
name: gg-deployment-health-test
description: Use when adding or evaluating automated tests for post-deploy health verification.
---

# Test post-deploy health verification

Identify the public behavior of post-deploy health verification and the project's actual test runner. Build cases that can fail when this invariant breaks: health checks reflect user-facing dependencies. Include dependency outage and recovery, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
