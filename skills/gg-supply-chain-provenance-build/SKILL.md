---
name: gg-supply-chain-provenance-build
description: Use when implementing a requested change to artifact origin and build attestations.
---

# Build artifact origin and build attestations

Trace the current path for artifact origin and build attestations from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: published artifact traces to the reviewed source commit.

Cover the relevant normal and failure paths, including mismatched digest and unsigned artifact. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
