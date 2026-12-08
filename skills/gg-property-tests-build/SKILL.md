---
name: gg-property-tests-build
description: Use when implementing a requested change to generated invariant checks.
---

# Build generated invariant checks

Trace the current path for generated invariant checks from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: generators include boundary and shrinking cases.

Cover the relevant normal and failure paths, including seed replay of a failure. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
