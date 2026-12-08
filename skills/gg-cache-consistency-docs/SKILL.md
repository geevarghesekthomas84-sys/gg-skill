---
name: gg-cache-consistency-docs
description: Use when writing or updating documentation for consistency boundaries for cached reads.
---

# Document consistency boundaries for cached reads

Identify the reader and the task they need to complete with consistency boundaries for cached reads. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: staleness window is explicit for each user flow.

Provide a minimal example and a troubleshooting case covering write-followed-by-read and expiry. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
