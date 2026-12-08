---
name: gg-long-running-jobs-build
description: Use when implementing a requested change to asynchronous job status APIs.
---

# Build asynchronous job status APIs

Trace the current path for asynchronous job status APIs from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: clients can distinguish queued running failed and complete.

Cover the relevant normal and failure paths, including polling and retry after failure. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
