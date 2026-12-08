---
name: gg-screen-reader-build
description: Use when implementing a requested change to mobile accessibility semantics.
---

# Build mobile accessibility semantics

Trace the current path for mobile accessibility semantics from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: controls expose name role and state.

Cover the relevant normal and failure paths, including platform screen reader traversal. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
