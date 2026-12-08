---
name: gg-rate-limits-docs
description: Use when writing or updating documentation for per-identity request limits.
---

# Document per-identity request limits

Identify the reader and the task they need to complete with per-identity request limits. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: one client cannot consume another client's budget.

Provide a minimal example and a troubleshooting case covering burst reset and concurrent callers. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
