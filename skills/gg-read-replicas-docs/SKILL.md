---
name: gg-read-replicas-docs
description: Use when writing or updating documentation for replica-backed reads after writes.
---

# Document replica-backed reads after writes

Identify the reader and the task they need to complete with replica-backed reads after writes. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: read-after-write flows do not silently show stale state.

Provide a minimal example and a troubleshooting case covering replica lag and failover. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
