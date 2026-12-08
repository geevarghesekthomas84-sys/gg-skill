---
name: gg-content-negotiation-build
description: Use when implementing a requested change to request and response media types.
---

# Build request and response media types

Trace the current path for request and response media types from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: unsupported representations fail with a stable contract.

Cover the relevant normal and failure paths, including missing Accept and wrong Content-Type. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
