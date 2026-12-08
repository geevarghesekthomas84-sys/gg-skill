---
name: gg-migration-strategy-docs
description: Use when writing or updating documentation for incremental replacement of legacy code.
---

# Document incremental replacement of legacy code

Identify the reader and the task they need to complete with incremental replacement of legacy code. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: old and new paths agree while traffic shifts.

Provide a minimal example and a troubleshooting case covering shadow comparison and rollback. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
