---
name: gg-tool-calling-build
description: Use when implementing a requested change to agent tool selection and arguments.
---

# Build agent tool selection and arguments

Trace the current path for agent tool selection and arguments from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: tool arguments satisfy schema and authorization before execution.

Cover the relevant normal and failure paths, including invalid args and denied action. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
