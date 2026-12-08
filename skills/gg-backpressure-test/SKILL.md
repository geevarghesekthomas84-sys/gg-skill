---
name: gg-backpressure-test
description: Use when adding or evaluating automated tests for control of work entering a busy system.
---

# Test control of work entering a busy system

Identify the public behavior of control of work entering a busy system and the project's actual test runner. Build cases that can fail when this invariant breaks: overload is rejected or queued within a known bound. Include slow consumer and traffic burst, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
