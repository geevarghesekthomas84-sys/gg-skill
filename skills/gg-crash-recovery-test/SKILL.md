---
name: gg-crash-recovery-test
description: Use when adding or evaluating automated tests for recovery after application crashes.
---

# Test recovery after application crashes

Identify the public behavior of recovery after application crashes and the project's actual test runner. Build cases that can fail when this invariant breaks: incomplete writes do not become accepted records. Include kill during save, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
