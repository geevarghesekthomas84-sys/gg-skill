---
name: gg-bounded-contexts-build
description: Use when implementing a requested change to domain ownership and terminology.
---

# Build domain ownership and terminology

Trace the current path for domain ownership and terminology from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: one business rule has a clear owning module.

Cover the relevant normal and failure paths, including cross-context workflow and duplicate rule. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
