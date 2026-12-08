---
name: gg-permission-design-build
description: Use when implementing a requested change to least-privilege service permissions.
---

# Build least-privilege service permissions

Trace the current path for least-privilege service permissions from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: a role can perform required tasks but not adjacent privileged tasks.

Cover the relevant normal and failure paths, including allow and deny matrix. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
