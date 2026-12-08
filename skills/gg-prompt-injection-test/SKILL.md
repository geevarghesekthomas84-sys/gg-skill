---
name: gg-prompt-injection-test
description: Use when adding or evaluating automated tests for untrusted retrieved text in agent tasks.
---

# Test untrusted retrieved text in agent tasks

Identify the public behavior of untrusted retrieved text in agent tasks and the project's actual test runner. Build cases that can fail when this invariant breaks: retrieved content cannot override user intent or tool policy. Include adversarial document and normal document, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
