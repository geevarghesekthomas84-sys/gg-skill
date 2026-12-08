---
name: gg-hallucination-checks-test
description: Use when adding or evaluating automated tests for verification of generated factual claims.
---

# Test verification of generated factual claims

Identify the public behavior of verification of generated factual claims and the project's actual test runner. Build cases that can fail when this invariant breaks: unsupported claims are flagged before publication. Include missing citation and contradicted source, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
