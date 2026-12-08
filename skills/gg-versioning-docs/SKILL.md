---
name: gg-versioning-docs
description: Use when writing or updating documentation for compatible API version evolution.
---

# Document compatible API version evolution

Identify the reader and the task they need to complete with compatible API version evolution. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: old clients keep their documented response contract.

Provide a minimal example and a troubleshooting case covering old and new client fixtures. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
