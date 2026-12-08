---
name: gg-model-fallback-build
description: Use when implementing a requested change to failover between model providers.
---

# Build failover between model providers

Trace the current path for failover between model providers from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: fallback preserves the task contract and privacy scope.

Cover the relevant normal and failure paths, including provider outage and incompatible output. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
