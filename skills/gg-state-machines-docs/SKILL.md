---
name: gg-state-machines-docs
description: Use when writing or updating documentation for explicit state transitions.
---

# Document explicit state transitions

Identify the reader and the task they need to complete with explicit state transitions. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: invalid transitions cannot mutate persisted state.

Provide a minimal example and a troubleshooting case covering transition matrix. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
