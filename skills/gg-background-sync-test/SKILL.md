---
name: gg-background-sync-test
description: Use when adding or evaluating automated tests for mobile synchronization under OS scheduling.
---

# Test mobile synchronization under OS scheduling

Identify the public behavior of mobile synchronization under OS scheduling and the project's actual test runner. Build cases that can fail when this invariant breaks: interrupted sync resumes without duplicate mutation. Include app kill and reconnect, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
