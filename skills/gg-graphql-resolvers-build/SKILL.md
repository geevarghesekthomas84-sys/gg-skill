---
name: gg-graphql-resolvers-build
description: Use when implementing a requested change to GraphQL field resolution and permissions.
---

# Build GraphQL field resolution and permissions

Trace the current path for GraphQL field resolution and permissions from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: nested fields enforce the same object access rules.

Cover the relevant normal and failure paths, including nested unauthorized field and batching. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
