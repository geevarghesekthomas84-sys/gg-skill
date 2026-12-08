---
name: gg-permissions-build
description: Use when implementing a requested change to camera location and notification permissions.
---

# Build camera location and notification permissions

Trace the current path for camera location and notification permissions from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: denial keeps the core task usable.

Cover the relevant normal and failure paths, including denied limited and granted states. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
