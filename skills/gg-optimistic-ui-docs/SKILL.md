---
name: gg-optimistic-ui-docs
description: Use when writing or updating documentation for immediate UI updates before server confirmation.
---

# Document immediate UI updates before server confirmation

Identify the reader and the task they need to complete with immediate UI updates before server confirmation. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: a failed mutation restores the correct prior state.

Provide a minimal example and a troubleshooting case covering concurrent edits and rejected response. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
