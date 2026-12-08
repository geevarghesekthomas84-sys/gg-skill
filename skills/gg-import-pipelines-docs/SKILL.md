---
name: gg-import-pipelines-docs
description: Use when writing or updating documentation for CSV and JSON ingestion.
---

# Document CSV and JSON ingestion

Identify the reader and the task they need to complete with CSV and JSON ingestion. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: bad rows are reported without corrupting accepted rows.

Provide a minimal example and a troubleshooting case covering mixed valid and invalid batch. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
