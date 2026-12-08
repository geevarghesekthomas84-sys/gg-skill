---
name: gg-event-contracts-build
description: Use when implementing a requested change to domain event schemas and consumers.
---

# Build domain event schemas and consumers

Trace the current path for domain event schemas and consumers from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: old consumers tolerate additive event changes.

Cover the relevant normal and failure paths, including replay old and new payloads. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
