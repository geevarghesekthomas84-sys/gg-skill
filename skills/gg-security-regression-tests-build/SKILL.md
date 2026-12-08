---
name: gg-security-regression-tests-build
description: Use when implementing a requested change to tests for fixed authorization defects.
---

# Build tests for fixed authorization defects

Trace the current path for tests for fixed authorization defects from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: a test proves the previous exploit no longer works.

Cover the relevant normal and failure paths, including cross-identity request and permitted request. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
