---
name: gg-mutation-testing-build
description: Use when implementing a requested change to verification that assertions catch regressions.
---

# Build verification that assertions catch regressions

Trace the current path for verification that assertions catch regressions from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: surviving mutations are inspected before claiming coverage.

Cover the relevant normal and failure paths, including changed branch and surviving mutant. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
