---
name: gg-model-fallback-test
description: Use when adding or evaluating automated tests for failover between model providers.
---

# Test failover between model providers

Identify the public behavior of failover between model providers and the project's actual test runner. Build cases that can fail when this invariant breaks: fallback preserves the task contract and privacy scope. Include provider outage and incompatible output, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
