---
name: gg-app-bundles-build
description: Use when implementing a requested change to mobile package size and delivery.
---

# Build mobile package size and delivery

Trace the current path for mobile package size and delivery from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: optional assets do not block first-use flow.

Cover the relevant normal and failure paths, including fresh install and on-demand asset failure. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
