---
name: gg-transaction-boundaries-docs
description: Use when writing or updating documentation for atomic multi-record changes.
---

# Document atomic multi-record changes

Identify the reader and the task they need to complete with atomic multi-record changes. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: partial failure leaves no half-applied business operation.

Provide a minimal example and a troubleshooting case covering failure between writes. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
