---
name: gg-large-text-test
description: Use when adding or evaluating automated tests for font scaling and dynamic type.
---

# Test font scaling and dynamic type

Identify the public behavior of font scaling and dynamic type and the project's actual test runner. Build cases that can fail when this invariant breaks: essential actions remain reachable at maximum text size. Include large type and landscape, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
