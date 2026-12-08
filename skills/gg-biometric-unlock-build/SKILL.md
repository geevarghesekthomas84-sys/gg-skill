---
name: gg-biometric-unlock-build
description: Use when implementing a requested change to biometric access to local secrets.
---

# Build biometric access to local secrets

Trace the current path for biometric access to local secrets from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: biometric failure never bypasses device authentication.

Cover the relevant normal and failure paths, including changed enrollment and canceled prompt. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
