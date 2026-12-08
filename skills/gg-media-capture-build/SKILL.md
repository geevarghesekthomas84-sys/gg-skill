---
name: gg-media-capture-build
description: Use when implementing a requested change to camera and microphone capture workflows.
---

# Build camera and microphone capture workflows

Trace the current path for camera and microphone capture workflows from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: denied capture permissions leave a usable alternative.

Cover the relevant normal and failure paths, including permission denial and interrupted capture. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
