---
name: gg-snapshot-testing-test
description: Use when adding or evaluating automated tests for maintained expected-output snapshots.
---

# Test maintained expected-output snapshots

Identify the public behavior of maintained expected-output snapshots and the project's actual test runner. Build cases that can fail when this invariant breaks: snapshot updates are reviewed for behavioral changes. Include unexpected field and intentional update, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
