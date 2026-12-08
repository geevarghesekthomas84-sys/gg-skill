---
name: gg-visual-regression-test
description: Use when adding or evaluating automated tests for visual changes across viewports.
---

# Test visual changes across viewports

Identify the public behavior of visual changes across viewports and the project's actual test runner. Build cases that can fail when this invariant breaks: intentional appearance changes are reviewed before baseline updates. Include mobile desktop and dark mode, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
