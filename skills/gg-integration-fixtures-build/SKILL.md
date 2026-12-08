---
name: gg-integration-fixtures-build
description: Use when implementing a requested change to isolated database and service fixtures.
---

# Build isolated database and service fixtures

Trace the current path for isolated database and service fixtures from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: each test starts without state from another test.

Cover the relevant normal and failure paths, including reordered test execution. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
