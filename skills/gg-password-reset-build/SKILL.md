---
name: gg-password-reset-build
description: Use when implementing a requested change to account recovery token flow.
---

# Build account recovery token flow

Trace the current path for account recovery token flow from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: reset tokens are single-use and expire.

Cover the relevant normal and failure paths, including consumed token and account enumeration. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
