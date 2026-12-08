---
name: gg-configuration-drift-build
description: Use when implementing a requested change to configuration consistency across environments.
---

# Build configuration consistency across environments

Trace the current path for configuration consistency across environments from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: secrets and environment-specific values stay out of shared files.

Cover the relevant normal and failure paths, including diff staging and production. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
