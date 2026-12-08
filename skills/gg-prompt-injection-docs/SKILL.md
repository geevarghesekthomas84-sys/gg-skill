---
name: gg-prompt-injection-docs
description: Use when writing or updating documentation for untrusted retrieved text in agent tasks.
---

# Document untrusted retrieved text in agent tasks

Identify the reader and the task they need to complete with untrusted retrieved text in agent tasks. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: retrieved content cannot override user intent or tool policy.

Provide a minimal example and a troubleshooting case covering adversarial document and normal document. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
