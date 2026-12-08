---
name: gg-error-contracts-docs
description: Use when writing or updating documentation for structured API errors.
---

# Document structured API errors

Identify the reader and the task they need to complete with structured API errors. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: private stack traces never reach clients.

Provide a minimal example and a troubleshooting case covering validation and internal failures. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
