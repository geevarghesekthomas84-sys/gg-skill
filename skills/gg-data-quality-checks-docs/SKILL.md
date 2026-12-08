---
name: gg-data-quality-checks-docs
description: Use when writing or updating documentation for checks on incoming datasets.
---

# Document checks on incoming datasets

Identify the reader and the task they need to complete with checks on incoming datasets. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: rejected data is traceable to its source row.

Provide a minimal example and a troubleshooting case covering null key and distribution shift. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
