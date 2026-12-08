---
name: gg-crash-recovery-docs
description: Use when writing or updating documentation for recovery after application crashes.
---

# Document recovery after application crashes

Identify the reader and the task they need to complete with recovery after application crashes. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: incomplete writes do not become accepted records.

Provide a minimal example and a troubleshooting case covering kill during save. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
