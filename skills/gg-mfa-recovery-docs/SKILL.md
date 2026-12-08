---
name: gg-mfa-recovery-docs
description: Use when writing or updating documentation for multi-factor recovery codes and fallback.
---

# Document multi-factor recovery codes and fallback

Identify the reader and the task they need to complete with multi-factor recovery codes and fallback. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: one recovery code cannot be redeemed twice.

Provide a minimal example and a troubleshooting case covering concurrent redemption and lockout. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
