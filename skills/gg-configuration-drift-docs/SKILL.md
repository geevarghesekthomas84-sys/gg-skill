---
name: gg-configuration-drift-docs
description: Use when writing or updating documentation for configuration consistency across environments.
---

# Document configuration consistency across environments

Identify the reader and the task they need to complete with configuration consistency across environments. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: secrets and environment-specific values stay out of shared files.

Provide a minimal example and a troubleshooting case covering diff staging and production. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
