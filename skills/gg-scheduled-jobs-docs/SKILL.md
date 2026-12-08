---
name: gg-scheduled-jobs-docs
description: Use when writing or updating documentation for time-based background tasks.
---

# Document time-based background tasks

Identify the reader and the task they need to complete with time-based background tasks. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: missed or repeated triggers do not corrupt state.

Provide a minimal example and a troubleshooting case covering delayed and duplicate run. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
