---
name: gg-encryption-at-rest-build
description: Use when implementing a requested change to application-level data encryption.
---

# Build application-level data encryption

Trace the current path for application-level data encryption from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: key rotation preserves access to existing ciphertext.

Cover the relevant normal and failure paths, including old key and corrupted ciphertext. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
