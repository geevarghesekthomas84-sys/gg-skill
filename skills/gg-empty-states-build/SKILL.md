---
name: gg-empty-states-build
description: Use when implementing a requested change to useful empty search and collection screens.
---

# Build useful empty search and collection screens

Trace the current path for useful empty search and collection screens from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: an empty result never masquerades as a loading failure.

Cover the relevant normal and failure paths, including zero results and cleared filters. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
