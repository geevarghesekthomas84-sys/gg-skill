---
name: gg-error-boundaries-docs
description: Use when writing or updating documentation for component failures and recovery UI.
---

# Document component failures and recovery UI

Identify the reader and the task they need to complete with component failures and recovery UI. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: an error in one region does not erase unrelated work.

Provide a minimal example and a troubleshooting case covering throwing child and retry. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
