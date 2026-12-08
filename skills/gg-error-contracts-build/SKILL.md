---
name: gg-error-contracts-build
description: Use when implementing a requested change to structured API errors.
---

# Build structured API errors

Trace the current path for structured API errors from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: private stack traces never reach clients.

Cover the relevant normal and failure paths, including validation and internal failures. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
