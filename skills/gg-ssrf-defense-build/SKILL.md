---
name: gg-ssrf-defense-build
description: Use when implementing a requested change to server-side URL fetching.
---

# Build server-side URL fetching

Trace the current path for server-side URL fetching from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: untrusted URLs cannot reach private addresses or metadata services.

Cover the relevant normal and failure paths, including redirect and DNS changes. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
