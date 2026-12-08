---
name: gg-queue-workers-build
description: Use when implementing a requested change to background worker processing.
---

# Build background worker processing

Trace the current path for background worker processing from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: crashes do not lose work or produce duplicate external effects.

Cover the relevant normal and failure paths, including retry and worker interruption. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
