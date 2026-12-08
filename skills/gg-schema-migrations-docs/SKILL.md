---
name: gg-schema-migrations-docs
description: Use when writing or updating documentation for backward-compatible database migrations.
---

# Document backward-compatible database migrations

Identify the reader and the task they need to complete with backward-compatible database migrations. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: old and new application versions coexist during rollout.

Provide a minimal example and a troubleshooting case covering mixed-version read and write. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
