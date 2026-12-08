---
name: gg-cryptographic-key-rotation-test
description: Use when adding or evaluating automated tests for operational rotation of signing and encryption keys.
---

# Test operational rotation of signing and encryption keys

Identify the public behavior of operational rotation of signing and encryption keys and the project's actual test runner. Build cases that can fail when this invariant breaks: old data remains verifiable during the intended overlap. Include new key and retired key, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
