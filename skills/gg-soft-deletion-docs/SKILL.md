---
name: gg-soft-deletion-docs
description: Use when writing or updating documentation for logical deletion and restoration.
---

# Document logical deletion and restoration

Identify the reader and the task they need to complete with logical deletion and restoration. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: deleted records stay excluded from ordinary reads.

Provide a minimal example and a troubleshooting case covering restore and unique-key reuse. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
