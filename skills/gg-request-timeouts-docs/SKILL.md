---
name: gg-request-timeouts-docs
description: Use when writing or updating documentation for server and upstream request deadlines.
---

# Document server and upstream request deadlines

Identify the reader and the task they need to complete with server and upstream request deadlines. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: timed-out work does not keep mutating state unnoticed.

Provide a minimal example and a troubleshooting case covering upstream hang and client disconnect. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
