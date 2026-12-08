---
name: gg-network-handoffs-docs
description: Use when writing or updating documentation for connectivity changes between networks.
---

# Document connectivity changes between networks

Identify the reader and the task they need to complete with connectivity changes between networks. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: in-flight writes are resolved before retry.

Provide a minimal example and a troubleshooting case covering Wi-Fi to cellular transition. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
