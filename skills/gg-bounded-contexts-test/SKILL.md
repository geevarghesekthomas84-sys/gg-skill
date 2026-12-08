---
name: gg-bounded-contexts-test
description: Use when adding or evaluating automated tests for domain ownership and terminology.
---

# Test domain ownership and terminology

Identify the public behavior of domain ownership and terminology and the project's actual test runner. Build cases that can fail when this invariant breaks: one business rule has a clear owning module. Include cross-context workflow and duplicate rule, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
