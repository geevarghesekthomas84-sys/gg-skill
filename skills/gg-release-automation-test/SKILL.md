---
name: gg-release-automation-test
description: Use when adding or evaluating automated tests for versioned release preparation.
---

# Test versioned release preparation

Identify the public behavior of versioned release preparation and the project's actual test runner. Build cases that can fail when this invariant breaks: published artifact matches the reviewed commit and version. Include artifact checksum and tag, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
