---
name: gg-soak-testing-build
description: Use when implementing a requested change to long-duration resource stability tests.
---

# Build long-duration resource stability tests

Trace the current path for long-duration resource stability tests from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: resource usage returns to baseline after traffic stops.

Cover the relevant normal and failure paths, including memory growth and connection leak. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
