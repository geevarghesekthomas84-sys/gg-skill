---
name: gg-network-handoffs-test
description: Use when adding or evaluating automated tests for connectivity changes between networks.
---

# Test connectivity changes between networks

Identify the public behavior of connectivity changes between networks and the project's actual test runner. Build cases that can fail when this invariant breaks: in-flight writes are resolved before retry. Include Wi-Fi to cellular transition, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
