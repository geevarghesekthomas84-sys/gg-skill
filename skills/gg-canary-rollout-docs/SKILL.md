---
name: gg-canary-rollout-docs
description: Use when writing or updating documentation for progressive deployment to small cohorts.
---

# Document progressive deployment to small cohorts

Identify the reader and the task they need to complete with progressive deployment to small cohorts. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: rollback triggers before widespread user impact.

Provide a minimal example and a troubleshooting case covering bad canary and healthy baseline. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
