---
name: gg-data-locality-test
description: Use when adding or evaluating automated tests for placement of data and computation.
---

# Test placement of data and computation

Identify the public behavior of placement of data and computation and the project's actual test runner. Build cases that can fail when this invariant breaks: cross-region calls are explicit in latency and residency decisions. Include region outage and residency rule, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
