---
name: gg-local-database-migrations-build
description: Use when implementing a requested change to on-device schema upgrades.
---

# Build on-device schema upgrades

Trace the current path for on-device schema upgrades from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: failed migration leaves recoverable user data.

Cover the relevant normal and failure paths, including low storage and interrupted upgrade. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
