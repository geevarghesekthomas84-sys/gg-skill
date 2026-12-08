---
name: gg-local-database-migrations-docs
description: Use when writing or updating documentation for on-device schema upgrades.
---

# Document on-device schema upgrades

Identify the reader and the task they need to complete with on-device schema upgrades. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: failed migration leaves recoverable user data.

Provide a minimal example and a troubleshooting case covering low storage and interrupted upgrade. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
