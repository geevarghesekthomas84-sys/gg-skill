---
name: gg-state-machines-build
description: Use when implementing a requested change to explicit state transitions.
---

# Build explicit state transitions

Trace the current path for explicit state transitions from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: invalid transitions cannot mutate persisted state.

Cover the relevant normal and failure paths, including transition matrix. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
