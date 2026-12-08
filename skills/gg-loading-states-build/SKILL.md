---
name: gg-loading-states-build
description: Use when implementing a requested change to loading progress and pending actions.
---

# Build loading progress and pending actions

Trace the current path for loading progress and pending actions from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: repeated input cannot submit the same action twice.

Cover the relevant normal and failure paths, including slow and failed responses. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
