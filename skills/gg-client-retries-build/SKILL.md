---
name: gg-client-retries-build
description: Use when implementing a requested change to outbound API retries and backoff.
---

# Build outbound API retries and backoff

Trace the current path for outbound API retries and backoff from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: retries occur only for operations safe to repeat.

Cover the relevant normal and failure paths, including rate limit and non-idempotent write. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
