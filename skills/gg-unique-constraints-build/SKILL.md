---
name: gg-unique-constraints-build
description: Use when implementing a requested change to database uniqueness for business keys.
---

# Build database uniqueness for business keys

Trace the current path for database uniqueness for business keys from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: concurrent writers cannot create duplicate logical records.

Cover the relevant normal and failure paths, including parallel create attempts. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
