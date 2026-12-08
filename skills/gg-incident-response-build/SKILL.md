---
name: gg-incident-response-build
description: Use when implementing a requested change to incident triage and mitigation.
---

# Build incident triage and mitigation

Trace the current path for incident triage and mitigation from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: mitigation is reversible and preserves evidence.

Cover the relevant normal and failure paths, including rollback and recovery drill. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
