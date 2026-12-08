---
name: gg-queue-workers-docs
description: Use when writing or updating documentation for background worker processing.
---

# Document background worker processing

Identify the reader and the task they need to complete with background worker processing. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: crashes do not lose work or produce duplicate external effects.

Provide a minimal example and a troubleshooting case covering retry and worker interruption. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
