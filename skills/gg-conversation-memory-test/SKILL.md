---
name: gg-conversation-memory-test
description: Use when adding or evaluating automated tests for retention of long-running agent context.
---

# Test retention of long-running agent context

Identify the public behavior of retention of long-running agent context and the project's actual test runner. Build cases that can fail when this invariant breaks: stored memory can be corrected or removed. Include stale preference and deletion request, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
