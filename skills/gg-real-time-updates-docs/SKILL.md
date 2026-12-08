---
name: gg-real-time-updates-docs
description: Use when writing or updating documentation for live UI updates from server events.
---

# Document live UI updates from server events

Identify the reader and the task they need to complete with live UI updates from server events. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: duplicate or stale events cannot regress visible state.

Provide a minimal example and a troubleshooting case covering reconnect and out-of-order events. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
