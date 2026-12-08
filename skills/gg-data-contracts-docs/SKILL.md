---
name: gg-data-contracts-docs
description: Use when writing or updating documentation for shared schemas between producers and consumers.
---

# Document shared schemas between producers and consumers

Identify the reader and the task they need to complete with shared schemas between producers and consumers. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: breaking field changes are detected before deployment.

Provide a minimal example and a troubleshooting case covering old consumer and missing field. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
