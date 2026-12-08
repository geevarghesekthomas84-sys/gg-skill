---
name: gg-partition-management-docs
description: Use when writing or updating documentation for table partition creation and pruning.
---

# Document table partition creation and pruning

Identify the reader and the task they need to complete with table partition creation and pruning. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: boundary records land in a queryable partition.

Provide a minimal example and a troubleshooting case covering month rollover and missing partition. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
