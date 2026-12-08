---
name: gg-infrastructure-drift-docs
description: Use when writing or updating documentation for deployed infrastructure versus declared state.
---

# Document deployed infrastructure versus declared state

Identify the reader and the task they need to complete with deployed infrastructure versus declared state. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: unreviewed drift is detected before apply.

Provide a minimal example and a troubleshooting case covering manual change and plan output. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
