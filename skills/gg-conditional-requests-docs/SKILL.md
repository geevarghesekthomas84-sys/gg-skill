---
name: gg-conditional-requests-docs
description: Use when writing or updating documentation for ETag and conditional HTTP operations.
---

# Document ETag and conditional HTTP operations

Identify the reader and the task they need to complete with ETag and conditional HTTP operations. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: stale clients cannot overwrite a newer representation.

Provide a minimal example and a troubleshooting case covering If-Match conflict and unchanged read. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
