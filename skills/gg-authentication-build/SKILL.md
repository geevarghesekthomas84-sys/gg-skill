---
name: gg-authentication-build
description: Use when implementing a requested change to session establishment and renewal.
---

# Build session establishment and renewal

Trace the current path for session establishment and renewal from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: expired or revoked credentials cannot create a valid session.

Cover the relevant normal and failure paths, including expiry logout and replay. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
