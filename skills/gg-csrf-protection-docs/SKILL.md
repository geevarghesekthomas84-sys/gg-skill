---
name: gg-csrf-protection-docs
description: Use when writing or updating documentation for browser state-changing requests.
---

# Document browser state-changing requests

Identify the reader and the task they need to complete with browser state-changing requests. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: cross-site requests cannot reuse ambient credentials.

Provide a minimal example and a troubleshooting case covering missing and valid token. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
