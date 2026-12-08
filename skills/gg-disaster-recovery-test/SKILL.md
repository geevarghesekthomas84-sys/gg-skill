---
name: gg-disaster-recovery-test
description: Use when adding or evaluating automated tests for recovery of service after regional failure.
---

# Test recovery of service after regional failure

Identify the public behavior of recovery of service after regional failure and the project's actual test runner. Build cases that can fail when this invariant breaks: recovery steps meet measured RPO and RTO. Include restore drill and missing dependency, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
