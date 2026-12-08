---
name: gg-state-machines-test
description: Use when adding or evaluating automated tests for explicit state transitions.
---

# Test explicit state transitions

Identify the public behavior of explicit state transitions and the project's actual test runner. Build cases that can fail when this invariant breaks: invalid transitions cannot mutate persisted state. Include transition matrix, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
