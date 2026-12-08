---
name: gg-deep-links-test
description: Use when adding or evaluating automated tests for mobile deep-link routing.
---

# Test mobile deep-link routing

Identify the public behavior of mobile deep-link routing and the project's actual test runner. Build cases that can fail when this invariant breaks: invalid links fail safely without opening privileged screens. Include cold and warm launch, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
