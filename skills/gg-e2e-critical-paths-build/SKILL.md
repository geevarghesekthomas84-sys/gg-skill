---
name: gg-e2e-critical-paths-build
description: Use when implementing a requested change to end-to-end user journeys.
---

# Build end-to-end user journeys

Trace the current path for end-to-end user journeys from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: a test fails when the visible workflow fails.

Cover the relevant normal and failure paths, including complete journey and failure step. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
