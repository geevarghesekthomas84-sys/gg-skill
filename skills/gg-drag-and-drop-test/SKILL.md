---
name: gg-drag-and-drop-test
description: Use when adding or evaluating automated tests for pointer and keyboard reordering.
---

# Test pointer and keyboard reordering

Identify the public behavior of pointer and keyboard reordering and the project's actual test runner. Build cases that can fail when this invariant breaks: reordering remains possible without a pointer. Include keyboard move and canceled drag, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
