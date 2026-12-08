---
name: gg-screen-reader-test
description: Use when adding or evaluating automated tests for mobile accessibility semantics.
---

# Test mobile accessibility semantics

Identify the public behavior of mobile accessibility semantics and the project's actual test runner. Build cases that can fail when this invariant breaks: controls expose name role and state. Include platform screen reader traversal, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
