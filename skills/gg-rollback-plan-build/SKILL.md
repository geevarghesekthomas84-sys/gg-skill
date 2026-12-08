---
name: gg-rollback-plan-build
description: Use when implementing a requested change to reversible deployment changes.
---

# Build reversible deployment changes

Trace the current path for reversible deployment changes from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: rollback remains possible after schema and code changes.

Cover the relevant normal and failure paths, including rehearse previous release. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
