---
name: gg-path-containment-build
description: Use when implementing a requested change to filesystem operations from user paths.
---

# Build filesystem operations from user paths

Trace the current path for filesystem operations from user paths from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: resolved paths remain under the authorized root.

Cover the relevant normal and failure paths, including traversal symlink and normal path. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
