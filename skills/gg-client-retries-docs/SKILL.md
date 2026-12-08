---
name: gg-client-retries-docs
description: Use when writing or updating documentation for outbound API retries and backoff.
---

# Document outbound API retries and backoff

Identify the reader and the task they need to complete with outbound API retries and backoff. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: retries occur only for operations safe to repeat.

Provide a minimal example and a troubleshooting case covering rate limit and non-idempotent write. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
