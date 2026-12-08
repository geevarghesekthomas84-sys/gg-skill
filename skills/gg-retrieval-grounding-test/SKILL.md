---
name: gg-retrieval-grounding-test
description: Use when adding or evaluating automated tests for answers based on retrieved evidence.
---

# Test answers based on retrieved evidence

Identify the public behavior of answers based on retrieved evidence and the project's actual test runner. Build cases that can fail when this invariant breaks: claims distinguish retrieved facts from model inference. Include missing source and conflicting documents, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
