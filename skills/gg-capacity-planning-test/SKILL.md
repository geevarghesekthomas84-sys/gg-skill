---
name: gg-capacity-planning-test
description: Use when adding or evaluating automated tests for resource sizing for expected traffic.
---

# Test resource sizing for expected traffic

Identify the public behavior of resource sizing for expected traffic and the project's actual test runner. Build cases that can fail when this invariant breaks: capacity estimates include peak load and failure headroom. Include peak replay and single-node loss, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
