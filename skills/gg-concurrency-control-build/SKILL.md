---
name: gg-concurrency-control-build
description: Use when implementing a requested change to concurrent updates to shared state.
---

# Build concurrent updates to shared state

Trace the current path for concurrent updates to shared state from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: lost updates are detected or prevented.

Cover the relevant normal and failure paths, including parallel update collision. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
