---
name: gg-optimistic-ui-build
description: Use when implementing a requested change to immediate UI updates before server confirmation.
---

# Build immediate UI updates before server confirmation

Trace the current path for immediate UI updates before server confirmation from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: a failed mutation restores the correct prior state.

Cover the relevant normal and failure paths, including concurrent edits and rejected response. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
