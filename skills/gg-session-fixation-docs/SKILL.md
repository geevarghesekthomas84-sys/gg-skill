---
name: gg-session-fixation-docs
description: Use when writing or updating documentation for session ID rotation at authentication.
---

# Document session ID rotation at authentication

Identify the reader and the task they need to complete with session ID rotation at authentication. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: pre-login session IDs cannot become authenticated.

Provide a minimal example and a troubleshooting case covering login from an existing session. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
