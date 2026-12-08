---
name: gg-service-boundaries-docs
description: Use when writing or updating documentation for service decomposition decisions.
---

# Document service decomposition decisions

Identify the reader and the task they need to complete with service decomposition decisions. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: a split has a clear owner for transactions and failures.

Provide a minimal example and a troubleshooting case covering cross-service failure scenario. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
