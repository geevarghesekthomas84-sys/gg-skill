---
name: gg-loading-states-test
description: Use when adding or evaluating automated tests for loading progress and pending actions.
---

# Test loading progress and pending actions

Identify the public behavior of loading progress and pending actions and the project's actual test runner. Build cases that can fail when this invariant breaks: repeated input cannot submit the same action twice. Include slow and failed responses, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
