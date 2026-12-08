---
name: gg-saga-compensation-docs
description: Use when writing or updating documentation for multi-step distributed transactions.
---

# Document multi-step distributed transactions

Identify the reader and the task they need to complete with multi-step distributed transactions. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: partial completion has a defined recovery path.

Provide a minimal example and a troubleshooting case covering failure after external side effect. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
