---
name: gg-secrets-rotation-build
description: Use when implementing a requested change to production credential rollover.
---

# Build production credential rollover

Trace the current path for production credential rollover from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: rotation does not require downtime or expose old secrets.

Cover the relevant normal and failure paths, including dual-key window and rollback. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
