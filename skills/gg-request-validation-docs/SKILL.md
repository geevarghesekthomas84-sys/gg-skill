---
name: gg-request-validation-docs
description: Use when writing or updating documentation for HTTP request parsing and schema validation.
---

# Document HTTP request parsing and schema validation

Identify the reader and the task they need to complete with HTTP request parsing and schema validation. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: malformed input fails before domain mutation.

Provide a minimal example and a troubleshooting case covering missing wrong-type and extra fields. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
