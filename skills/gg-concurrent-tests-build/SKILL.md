---
name: gg-concurrent-tests-build
description: Use when implementing a requested change to race and interleaving regression tests.
---

# Build race and interleaving regression tests

Trace the current path for race and interleaving regression tests from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: the test fails for the harmful interleaving.

Cover the relevant normal and failure paths, including parallel writes and lock contention. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
