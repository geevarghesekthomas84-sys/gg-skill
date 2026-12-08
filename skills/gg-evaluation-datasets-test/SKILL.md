---
name: gg-evaluation-datasets-test
description: Use when adding or evaluating automated tests for versioned datasets for agent evaluation.
---

# Test versioned datasets for agent evaluation

Identify the public behavior of versioned datasets for agent evaluation and the project's actual test runner. Build cases that can fail when this invariant breaks: evaluation examples remain reproducible and uncontaminated. Include seed replay and held-out case, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
