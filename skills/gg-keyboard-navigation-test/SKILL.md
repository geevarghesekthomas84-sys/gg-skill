---
name: gg-keyboard-navigation-test
description: Use when adding or evaluating automated tests for keyboard navigation across interactive controls.
---

# Test keyboard navigation across interactive controls

Identify the public behavior of keyboard navigation across interactive controls and the project's actual test runner. Build cases that can fail when this invariant breaks: focus order follows the visible task flow. Include Tab and Shift+Tab paths, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
