---
name: gg-worker-concurrency-docs
description: Use when writing or updating documentation for background worker throughput tuning.
---

# Document background worker throughput tuning

Identify the reader and the task they need to complete with background worker throughput tuning. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: parallelism does not exceed downstream capacity.

Provide a minimal example and a troubleshooting case covering burst queue and slow dependency. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
