---
name: gg-blob-lifecycle-test
description: Use when adding or evaluating automated tests for object storage references and cleanup.
---

# Test object storage references and cleanup

Identify the public behavior of object storage references and cleanup and the project's actual test runner. Build cases that can fail when this invariant breaks: cleanup never deletes a blob still referenced by a record. Include concurrent detach and retry, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
