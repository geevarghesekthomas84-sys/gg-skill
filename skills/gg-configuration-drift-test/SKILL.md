---
name: gg-configuration-drift-test
description: Use when adding or evaluating automated tests for configuration consistency across environments.
---

# Test configuration consistency across environments

Identify the public behavior of configuration consistency across environments and the project's actual test runner. Build cases that can fail when this invariant breaks: secrets and environment-specific values stay out of shared files. Include diff staging and production, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
