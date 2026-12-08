---
name: gg-empty-states-test
description: Use when adding or evaluating automated tests for useful empty search and collection screens.
---

# Test useful empty search and collection screens

Identify the public behavior of useful empty search and collection screens and the project's actual test runner. Build cases that can fail when this invariant breaks: an empty result never masquerades as a loading failure. Include zero results and cleared filters, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
