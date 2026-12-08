---
name: gg-queue-workers-test
description: Use when adding or evaluating automated tests for background worker processing.
---

# Test background worker processing

Identify the public behavior of background worker processing and the project's actual test runner. Build cases that can fail when this invariant breaks: crashes do not lose work or produce duplicate external effects. Include retry and worker interruption, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
