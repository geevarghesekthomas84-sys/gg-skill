---
name: gg-multi-agent-handoffs-test
description: Use when adding or evaluating automated tests for transfer of work between specialized agents.
---

# Test transfer of work between specialized agents

Identify the public behavior of transfer of work between specialized agents and the project's actual test runner. Build cases that can fail when this invariant breaks: handoffs preserve task constraints and evidence. Include partial result and conflicting conclusion, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
