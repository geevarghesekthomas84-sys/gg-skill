---
name: gg-widget-updates-build
description: Use when implementing a requested change to home-screen widget refresh and actions.
---

# Build home-screen widget refresh and actions

Trace the current path for home-screen widget refresh and actions from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: stale widget data cannot trigger an invalid action.

Cover the relevant normal and failure paths, including app logout and delayed refresh. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
