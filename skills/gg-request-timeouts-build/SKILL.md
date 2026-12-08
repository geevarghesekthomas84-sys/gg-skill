---
name: gg-request-timeouts-build
description: Use when implementing a requested change to server and upstream request deadlines.
---

# Build server and upstream request deadlines

Trace the current path for server and upstream request deadlines from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: timed-out work does not keep mutating state unnoticed.

Cover the relevant normal and failure paths, including upstream hang and client disconnect. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
