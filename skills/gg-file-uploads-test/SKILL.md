---
name: gg-file-uploads-test
description: Use when adding or evaluating automated tests for streamed upload validation.
---

# Test streamed upload validation

Identify the public behavior of streamed upload validation and the project's actual test runner. Build cases that can fail when this invariant breaks: untrusted filenames never determine filesystem paths. Include oversized file and path-like name, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
