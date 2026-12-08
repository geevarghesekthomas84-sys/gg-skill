---
name: gg-theme-switching-test
description: Use when adding or evaluating automated tests for light dark and high-contrast themes.
---

# Test light dark and high-contrast themes

Identify the public behavior of light dark and high-contrast themes and the project's actual test runner. Build cases that can fail when this invariant breaks: stored theme choice does not cause unreadable content. Include first paint and system preference change, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
