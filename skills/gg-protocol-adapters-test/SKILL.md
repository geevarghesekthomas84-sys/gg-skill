---
name: gg-protocol-adapters-test
description: Use when adding or evaluating automated tests for translation between transport and domain models.
---

# Test translation between transport and domain models

Identify the public behavior of translation between transport and domain models and the project's actual test runner. Build cases that can fail when this invariant breaks: domain rules stay independent of protocol details. Include HTTP and queue inputs, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
