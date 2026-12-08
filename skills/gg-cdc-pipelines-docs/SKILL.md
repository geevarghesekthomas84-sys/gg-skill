---
name: gg-cdc-pipelines-docs
description: Use when writing or updating documentation for change-data-capture consumers.
---

# Document change-data-capture consumers

Identify the reader and the task they need to complete with change-data-capture consumers. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: replayed events cannot corrupt materialized state.

Provide a minimal example and a troubleshooting case covering duplicate and out-of-order change. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
