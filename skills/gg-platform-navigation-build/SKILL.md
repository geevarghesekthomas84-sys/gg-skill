---
name: gg-platform-navigation-build
description: Use when implementing a requested change to back gestures and navigation stacks.
---

# Build back gestures and navigation stacks

Trace the current path for back gestures and navigation stacks from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: back navigation returns to the expected task state.

Cover the relevant normal and failure paths, including deep link and repeated back. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
