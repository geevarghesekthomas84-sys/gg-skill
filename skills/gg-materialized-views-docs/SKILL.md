---
name: gg-materialized-views-docs
description: Use when writing or updating documentation for derived database views and refresh.
---

# Document derived database views and refresh

Identify the reader and the task they need to complete with derived database views and refresh. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: refresh produces a coherent snapshot for readers.

Provide a minimal example and a troubleshooting case covering concurrent source writes. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
