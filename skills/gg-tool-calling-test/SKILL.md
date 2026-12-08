---
name: gg-tool-calling-test
description: Use when adding or evaluating automated tests for agent tool selection and arguments.
---

# Test agent tool selection and arguments

Identify the public behavior of agent tool selection and arguments and the project's actual test runner. Build cases that can fail when this invariant breaks: tool arguments satisfy schema and authorization before execution. Include invalid args and denied action, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
