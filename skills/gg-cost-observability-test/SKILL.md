---
name: gg-cost-observability-test
description: Use when adding or evaluating automated tests for attribution of cloud spend to workloads.
---

# Test attribution of cloud spend to workloads

Identify the public behavior of attribution of cloud spend to workloads and the project's actual test runner. Build cases that can fail when this invariant breaks: cost reports identify owner and anomalous growth. Include idle resource and traffic spike, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
