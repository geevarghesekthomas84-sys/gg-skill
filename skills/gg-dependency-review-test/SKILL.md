---
name: gg-dependency-review-test
description: Use when adding or evaluating automated tests for third-party dependency updates.
---

# Test third-party dependency updates

Identify the public behavior of third-party dependency updates and the project's actual test runner. Build cases that can fail when this invariant breaks: upgrades preserve behavior and use verified advisories. Include lockfile diff and focused tests, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
