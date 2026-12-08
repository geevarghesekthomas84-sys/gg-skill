---
name: gg-encryption-at-rest-docs
description: Use when writing or updating documentation for application-level data encryption.
---

# Document application-level data encryption

Identify the reader and the task they need to complete with application-level data encryption. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: key rotation preserves access to existing ciphertext.

Provide a minimal example and a troubleshooting case covering old key and corrupted ciphertext. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
