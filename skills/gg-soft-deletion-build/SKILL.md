---
name: gg-soft-deletion-build
description: Use when implementing a requested change to logical deletion and restoration.
---

# Build logical deletion and restoration

Trace the current path for logical deletion and restoration from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: deleted records stay excluded from ordinary reads.

Cover the relevant normal and failure paths, including restore and unique-key reuse. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
