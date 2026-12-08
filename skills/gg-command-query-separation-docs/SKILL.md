---
name: gg-command-query-separation-docs
description: Use when writing or updating documentation for separate read and write models.
---

# Document separate read and write models

Identify the reader and the task they need to complete with separate read and write models. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: read projections cannot authorize a write alone.

Provide a minimal example and a troubleshooting case covering stale projection and denied command. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
