---
name: gg-data-contracts-test
description: Use when adding or evaluating automated tests for shared schemas between producers and consumers.
---

# Test shared schemas between producers and consumers

Identify the public behavior of shared schemas between producers and consumers and the project's actual test runner. Build cases that can fail when this invariant breaks: breaking field changes are detected before deployment. Include old consumer and missing field, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
