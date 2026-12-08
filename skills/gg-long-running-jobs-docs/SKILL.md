---
name: gg-long-running-jobs-docs
description: Use when writing or updating documentation for asynchronous job status APIs.
---

# Document asynchronous job status APIs

Identify the reader and the task they need to complete with asynchronous job status APIs. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: clients can distinguish queued running failed and complete.

Provide a minimal example and a troubleshooting case covering polling and retry after failure. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
