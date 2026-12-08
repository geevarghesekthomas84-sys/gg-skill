---
name: gg-conversation-memory-build
description: Use when implementing a requested change to retention of long-running agent context.
---

# Build retention of long-running agent context

Trace the current path for retention of long-running agent context from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: stored memory can be corrected or removed.

Cover the relevant normal and failure paths, including stale preference and deletion request. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
