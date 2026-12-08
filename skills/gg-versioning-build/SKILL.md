---
name: gg-versioning-build
description: Use when implementing a requested change to compatible API version evolution.
---

# Build compatible API version evolution

Trace the current path for compatible API version evolution from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: old clients keep their documented response contract.

Cover the relevant normal and failure paths, including old and new client fixtures. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
