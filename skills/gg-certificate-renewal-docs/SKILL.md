---
name: gg-certificate-renewal-docs
description: Use when writing or updating documentation for TLS certificate expiry and replacement.
---

# Document TLS certificate expiry and replacement

Identify the reader and the task they need to complete with TLS certificate expiry and replacement. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: certificate rotation completes before expiry.

Provide a minimal example and a troubleshooting case covering renewal failure and chain validation. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.
