---
name: gg-service-identity-test
description: Use when adding or evaluating automated tests for machine-to-machine authentication.
---

# Test machine-to-machine authentication

Identify the public behavior of machine-to-machine authentication and the project's actual test runner. Build cases that can fail when this invariant breaks: service credentials are scoped to the intended audience. Include wrong audience and expired token, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
