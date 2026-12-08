---
name: gg-file-uploads-build
description: Use when implementing a requested change to streamed upload validation.
---

# Build streamed upload validation

Trace the current path for streamed upload validation from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: untrusted filenames never determine filesystem paths.

Cover the relevant normal and failure paths, including oversized file and path-like name. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
