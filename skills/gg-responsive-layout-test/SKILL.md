---
name: gg-responsive-layout-test
description: Use when adding or evaluating automated tests for layouts across narrow and wide viewports.
---

# Test layouts across narrow and wide viewports

Identify the public behavior of layouts across narrow and wide viewports and the project's actual test runner. Build cases that can fail when this invariant breaks: content remains usable without horizontal overflow. Include phone tablet and desktop widths, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
