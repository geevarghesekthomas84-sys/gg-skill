---
name: gg-offline-storage-test
description: Use when adding or evaluating automated tests for local mobile persistence.
---

# Test local mobile persistence

Identify the public behavior of local mobile persistence and the project's actual test runner. Build cases that can fail when this invariant breaks: queued edits survive restart and sync once. Include airplane mode and reconnect, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
