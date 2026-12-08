---
name: gg-encryption-at-rest-debug
description: Use when diagnosing an error or regression in application-level data encryption.
---

# Debug application-level data encryption

Capture expected and actual behavior for application-level data encryption. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: key rotation preserves access to existing ciphertext. Include old key and corrupted ciphertext in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
