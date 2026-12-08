---
name: gg-webhooks-docs
description: Use when writing or updating documentation for incoming webhook processing.
---

# Document incoming webhook processing

Identify the reader and the task they need to complete with incoming webhook processing. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: unverified or duplicate deliveries do not mutate state.

Provide a minimal example and a troubleshooting case covering bad signature and duplicate delivery. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
