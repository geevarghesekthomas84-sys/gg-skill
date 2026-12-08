---
name: gg-module-boundaries-build
description: Use when implementing a requested change to dependency boundaries between modules.
---

# Build dependency boundaries between modules

Trace the current path for dependency boundaries between modules from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: business logic does not depend on transport details.

Cover the relevant normal and failure paths, including dependency graph and focused import test. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
