---
name: gg-log-retention-test
description: Use when adding or evaluating automated tests for operational log storage lifecycle.
---

# Test operational log storage lifecycle

Identify the public behavior of operational log storage lifecycle and the project's actual test runner. Build cases that can fail when this invariant breaks: retention removes expired logs without deleting active evidence. Include expiry boundary and incident hold, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
