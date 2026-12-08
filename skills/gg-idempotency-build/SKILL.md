---
name: gg-idempotency-build
description: Use when implementing a requested change to idempotent write endpoints.
---

# Build idempotent write endpoints

Trace the current path for idempotent write endpoints from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: repeated keys do not duplicate side effects.

Cover the relevant normal and failure paths, including retry the same request. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
