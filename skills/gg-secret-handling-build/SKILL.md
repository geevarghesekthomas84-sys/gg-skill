---
name: gg-secret-handling-build
description: Use when implementing a requested change to credential loading and logging.
---

# Build credential loading and logging

Trace the current path for credential loading and logging from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: secrets never appear in source logs or error responses.

Cover the relevant normal and failure paths, including startup failure and debug output. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
