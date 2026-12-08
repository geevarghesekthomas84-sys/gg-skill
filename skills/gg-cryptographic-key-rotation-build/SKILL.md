---
name: gg-cryptographic-key-rotation-build
description: Use when implementing a requested change to operational rotation of signing and encryption keys.
---

# Build operational rotation of signing and encryption keys

Trace the current path for operational rotation of signing and encryption keys from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: old data remains verifiable during the intended overlap.

Cover the relevant normal and failure paths, including new key and retired key. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
