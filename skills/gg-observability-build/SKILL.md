---
name: gg-observability-build
description: Use when implementing a requested change to logs metrics and traces for a service.
---

# Build logs metrics and traces for a service

Trace the current path for logs metrics and traces for a service from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: a request can be followed without exposing private data.

Cover the relevant normal and failure paths, including trace across a failure. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
