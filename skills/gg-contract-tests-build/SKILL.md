---
name: gg-contract-tests-build
description: Use when implementing a requested change to consumer and provider contracts.
---

# Build consumer and provider contracts

Trace the current path for consumer and provider contracts from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: both sides agree on required fields and error behavior.

Cover the relevant normal and failure paths, including old and new schema fixtures. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
