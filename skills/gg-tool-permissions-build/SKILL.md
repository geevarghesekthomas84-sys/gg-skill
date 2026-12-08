---
name: gg-tool-permissions-build
description: Use when implementing a requested change to approval boundaries for agent actions.
---

# Build approval boundaries for agent actions

Trace the current path for approval boundaries for agent actions from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: tool calls execute only within granted scope.

Cover the relevant normal and failure paths, including read-only task and denied write. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
