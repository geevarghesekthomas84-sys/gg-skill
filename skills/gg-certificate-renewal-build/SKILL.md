---
name: gg-certificate-renewal-build
description: Use when implementing a requested change to TLS certificate expiry and replacement.
---

# Build TLS certificate expiry and replacement

Trace the current path for TLS certificate expiry and replacement from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: certificate rotation completes before expiry.

Cover the relevant normal and failure paths, including renewal failure and chain validation. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
