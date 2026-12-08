---
name: gg-biometric-unlock-test
description: Use when adding or evaluating automated tests for biometric access to local secrets.
---

# Test biometric access to local secrets

Identify the public behavior of biometric access to local secrets and the project's actual test runner. Build cases that can fail when this invariant breaks: biometric failure never bypasses device authentication. Include changed enrollment and canceled prompt, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
