---
name: gg-test-data-factories-build
description: Use when implementing a requested change to maintainable realistic test data.
---

# Build maintainable realistic test data

Trace the current path for maintainable realistic test data from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: factories keep valid defaults while exposing meaningful overrides.

Cover the relevant normal and failure paths, including minimal record and edge override. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
