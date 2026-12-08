---
name: gg-idempotency-docs
description: Use when writing or updating documentation for idempotent write endpoints.
---

# Document idempotent write endpoints

Identify the reader and the task they need to complete with idempotent write endpoints. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: repeated keys do not duplicate side effects.

Provide a minimal example and a troubleshooting case covering retry the same request. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
