---
name: gg-service-identity-build
description: Use when implementing a requested change to machine-to-machine authentication.
---

# Build machine-to-machine authentication

Trace the current path for machine-to-machine authentication from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: service credentials are scoped to the intended audience.

Cover the relevant normal and failure paths, including wrong audience and expired token. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
