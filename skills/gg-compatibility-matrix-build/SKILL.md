---
name: gg-compatibility-matrix-build
description: Use when implementing a requested change to tests across supported runtimes and clients.
---

# Build tests across supported runtimes and clients

Trace the current path for tests across supported runtimes and clients from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: declared support has a passing representative check.

Cover the relevant normal and failure paths, including old client and latest runtime. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
