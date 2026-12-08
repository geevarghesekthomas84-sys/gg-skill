---
name: gg-real-time-updates-test
description: Use when adding or evaluating automated tests for live UI updates from server events.
---

# Test live UI updates from server events

Identify the public behavior of live UI updates from server events and the project's actual test runner. Build cases that can fail when this invariant breaks: duplicate or stale events cannot regress visible state. Include reconnect and out-of-order events, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
