---
name: gg-structured-output-docs
description: Use when writing or updating documentation for model responses constrained to a schema.
---

# Document model responses constrained to a schema

Identify the reader and the task they need to complete with model responses constrained to a schema. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: invalid output cannot cross the application boundary.

Provide a minimal example and a troubleshooting case covering truncated JSON and extra fields. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
