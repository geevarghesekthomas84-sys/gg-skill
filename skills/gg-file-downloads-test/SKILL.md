---
name: gg-file-downloads-test
description: Use when adding or evaluating automated tests for browser download actions and status.
---

# Test browser download actions and status

Identify the public behavior of browser download actions and status and the project's actual test runner. Build cases that can fail when this invariant breaks: failed downloads are visible and retriable. Include expired link and interrupted transfer, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
