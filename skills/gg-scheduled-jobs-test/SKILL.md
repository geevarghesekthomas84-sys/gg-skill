---
name: gg-scheduled-jobs-test
description: Use when adding or evaluating automated tests for time-based background tasks.
---

# Test time-based background tasks

Identify the public behavior of time-based background tasks and the project's actual test runner. Build cases that can fail when this invariant breaks: missed or repeated triggers do not corrupt state. Include delayed and duplicate run, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
