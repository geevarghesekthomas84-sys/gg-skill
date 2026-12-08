---
name: gg-focus-management-test
description: Use when adding or evaluating automated tests for focus after dialogs and route changes.
---

# Test focus after dialogs and route changes

Identify the public behavior of focus after dialogs and route changes and the project's actual test runner. Build cases that can fail when this invariant breaks: focus returns to the invoking control when a dialog closes. Include open close and Escape paths, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
