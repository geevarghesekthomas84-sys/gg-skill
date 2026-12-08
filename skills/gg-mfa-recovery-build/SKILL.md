---
name: gg-mfa-recovery-build
description: Use when implementing a requested change to multi-factor recovery codes and fallback.
---

# Build multi-factor recovery codes and fallback

Trace the current path for multi-factor recovery codes and fallback from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: one recovery code cannot be redeemed twice.

Cover the relevant normal and failure paths, including concurrent redemption and lockout. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
