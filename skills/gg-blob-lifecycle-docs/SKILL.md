---
name: gg-blob-lifecycle-docs
description: Use when writing or updating documentation for object storage references and cleanup.
---

# Document object storage references and cleanup

Identify the reader and the task they need to complete with object storage references and cleanup. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: cleanup never deletes a blob still referenced by a record.

Provide a minimal example and a troubleshooting case covering concurrent detach and retry. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
