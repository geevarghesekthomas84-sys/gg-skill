---
name: gg-error-boundaries-build
description: Use when implementing a requested change to component failures and recovery UI.
---

# Build component failures and recovery UI

Trace the current path for component failures and recovery UI from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: an error in one region does not erase unrelated work.

Cover the relevant normal and failure paths, including throwing child and retry. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
