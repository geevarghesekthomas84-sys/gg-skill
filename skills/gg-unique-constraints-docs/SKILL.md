---
name: gg-unique-constraints-docs
description: Use when writing or updating documentation for database uniqueness for business keys.
---

# Document database uniqueness for business keys

Identify the reader and the task they need to complete with database uniqueness for business keys. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: concurrent writers cannot create duplicate logical records.

Provide a minimal example and a troubleshooting case covering parallel create attempts. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
