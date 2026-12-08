---
name: gg-retrieval-grounding-build
description: Use when implementing a requested change to answers based on retrieved evidence.
---

# Build answers based on retrieved evidence

Trace the current path for answers based on retrieved evidence from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: claims distinguish retrieved facts from model inference.

Cover the relevant normal and failure paths, including missing source and conflicting documents. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
