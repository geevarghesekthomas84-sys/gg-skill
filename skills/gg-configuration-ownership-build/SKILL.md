---
name: gg-configuration-ownership-build
description: Use when implementing a requested change to configuration defaults and precedence.
---

# Build configuration defaults and precedence

Trace the current path for configuration defaults and precedence from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: deployment overrides are visible and validated.

Cover the relevant normal and failure paths, including missing value and conflicting source. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
