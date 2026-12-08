---
name: gg-mobile-device-matrix-build
description: Use when implementing a requested change to tests across device capabilities.
---

# Build tests across device capabilities

Trace the current path for tests across device capabilities from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: critical flows work on the minimum supported device.

Cover the relevant normal and failure paths, including low memory and denied permission. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
