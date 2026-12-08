---
name: gg-drag-and-drop-build
description: Use when implementing a requested change to pointer and keyboard reordering.
---

# Build pointer and keyboard reordering

Trace the current path for pointer and keyboard reordering from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: reordering remains possible without a pointer.

Cover the relevant normal and failure paths, including keyboard move and canceled drag. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
