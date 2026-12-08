---
name: gg-virtualized-lists-test
description: Use when adding or evaluating automated tests for long list rendering and scroll restoration.
---

# Test long list rendering and scroll restoration

Identify the public behavior of long list rendering and scroll restoration and the project's actual test runner. Build cases that can fail when this invariant breaks: virtualization keeps the focused item reachable. Include keyboard navigation and variable row heights, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
