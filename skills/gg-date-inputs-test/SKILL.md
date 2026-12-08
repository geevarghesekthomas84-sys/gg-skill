---
name: gg-date-inputs-test
description: Use when adding or evaluating automated tests for date and time entry across locales.
---

# Test date and time entry across locales

Identify the public behavior of date and time entry across locales and the project's actual test runner. Build cases that can fail when this invariant breaks: stored instants and displayed local times remain distinguishable. Include DST boundary and invalid date, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
