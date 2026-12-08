---
name: gg-cryptographic-key-rotation-docs
description: Use when writing or updating documentation for operational rotation of signing and encryption keys.
---

# Document operational rotation of signing and encryption keys

Identify the reader and the task they need to complete with operational rotation of signing and encryption keys. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: old data remains verifiable during the intended overlap.

Provide a minimal example and a troubleshooting case covering new key and retired key. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
