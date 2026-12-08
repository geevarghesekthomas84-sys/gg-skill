---
name: gg-data-locality-docs
description: Use when writing or updating documentation for placement of data and computation.
---

# Document placement of data and computation

Identify the reader and the task they need to complete with placement of data and computation. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: cross-region calls are explicit in latency and residency decisions.

Provide a minimal example and a troubleshooting case covering region outage and residency rule. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
