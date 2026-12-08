---
name: gg-audit-logging-build
description: Use when implementing a requested change to security event records.
---

# Build security event records

Trace the current path for security event records from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: events identify action and actor without storing secrets.

Cover the relevant normal and failure paths, including failed login and permission denial. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
