---
name: gg-dependency-injection-build
description: Use when implementing a requested change to replaceable external dependencies.
---

# Build replaceable external dependencies

Trace the current path for replaceable external dependencies from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: production wiring and test wiring share one contract.

Cover the relevant normal and failure paths, including startup and fake implementation. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
