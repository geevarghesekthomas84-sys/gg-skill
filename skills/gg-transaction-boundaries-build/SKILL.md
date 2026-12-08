---
name: gg-transaction-boundaries-build
description: Use when implementing a requested change to atomic multi-record changes.
---

# Build atomic multi-record changes

Trace the current path for atomic multi-record changes from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: partial failure leaves no half-applied business operation.

Cover the relevant normal and failure paths, including failure between writes. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
