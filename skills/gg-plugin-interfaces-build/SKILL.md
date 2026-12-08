---
name: gg-plugin-interfaces-build
description: Use when implementing a requested change to extensible module interfaces.
---

# Build extensible module interfaces

Trace the current path for extensible module interfaces from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: untrusted plugins receive only declared capabilities.

Cover the relevant normal and failure paths, including unsupported hook and denied capability. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
