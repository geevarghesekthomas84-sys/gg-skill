---
name: gg-app-lifecycle-build
description: Use when implementing a requested change to pause resume and process restoration.
---

# Build pause resume and process restoration

Trace the current path for pause resume and process restoration from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: unsaved user state survives lifecycle interruption.

Cover the relevant normal and failure paths, including background and process restart. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
