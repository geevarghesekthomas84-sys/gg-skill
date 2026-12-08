---
name: gg-cache-invalidation-docs
description: Use when writing or updating documentation for derived data cache freshness.
---

# Document derived data cache freshness

Identify the reader and the task they need to complete with derived data cache freshness. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: mutations invalidate every affected cache key.

Provide a minimal example and a troubleshooting case covering write then read through cache. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
