---
name: gg-log-redaction-build
description: Use when implementing a requested change to removal of secrets from telemetry.
---

# Build removal of secrets from telemetry

Trace the current path for removal of secrets from telemetry from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: structured logs never serialize configured secret fields.

Cover the relevant normal and failure paths, including nested payload and exception. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
