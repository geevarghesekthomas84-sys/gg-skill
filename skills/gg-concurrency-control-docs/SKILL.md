---
name: gg-concurrency-control-docs
description: Use when writing or updating documentation for concurrent updates to shared state.
---

# Document concurrent updates to shared state

Identify the reader and the task they need to complete with concurrent updates to shared state. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: lost updates are detected or prevented.

Provide a minimal example and a troubleshooting case covering parallel update collision. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
