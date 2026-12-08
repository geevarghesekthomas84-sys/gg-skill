---
name: gg-pagination-docs
description: Use when writing or updating documentation for cursor pagination of changing collections.
---

# Document cursor pagination of changing collections

Identify the reader and the task they need to complete with cursor pagination of changing collections. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: items are not silently skipped or repeated across pages.

Provide a minimal example and a troubleshooting case covering insert between page requests. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
