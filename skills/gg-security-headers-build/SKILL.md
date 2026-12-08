---
name: gg-security-headers-build
description: Use when implementing a requested change to HTTP response hardening headers.
---

# Build HTTP response hardening headers

Trace the current path for HTTP response hardening headers from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: sensitive responses cannot be cached by shared intermediaries.

Cover the relevant normal and failure paths, including redirect and authenticated page. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
