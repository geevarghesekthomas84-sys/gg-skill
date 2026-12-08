---
name: gg-hallucination-checks-build
description: Use when implementing a requested change to verification of generated factual claims.
---

# Build verification of generated factual claims

Trace the current path for verification of generated factual claims from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: unsupported claims are flagged before publication.

Cover the relevant normal and failure paths, including missing citation and contradicted source. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
