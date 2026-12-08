---
name: gg-data-contracts-build
description: Use when implementing a requested change to shared schemas between producers and consumers.
---

# Build shared schemas between producers and consumers

Trace the current path for shared schemas between producers and consumers from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: breaking field changes are detected before deployment.

Cover the relevant normal and failure paths, including old consumer and missing field. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
