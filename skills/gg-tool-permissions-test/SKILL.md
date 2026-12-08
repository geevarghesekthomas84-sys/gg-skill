---
name: gg-tool-permissions-test
description: Use when adding or evaluating automated tests for approval boundaries for agent actions.
---

# Test approval boundaries for agent actions

Identify the public behavior of approval boundaries for agent actions and the project's actual test runner. Build cases that can fail when this invariant breaks: tool calls execute only within granted scope. Include read-only task and denied write, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
