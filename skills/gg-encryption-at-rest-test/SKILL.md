---
name: gg-encryption-at-rest-test
description: Use when adding or evaluating automated tests for application-level data encryption.
---

# Test application-level data encryption

Identify the public behavior of application-level data encryption and the project's actual test runner. Build cases that can fail when this invariant breaks: key rotation preserves access to existing ciphertext. Include old key and corrupted ciphertext, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
