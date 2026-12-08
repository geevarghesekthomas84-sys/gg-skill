---
name: gg-multi-agent-handoffs-build
description: Use when implementing a requested change to transfer of work between specialized agents.
---

# Build transfer of work between specialized agents

Trace the current path for transfer of work between specialized agents from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: handoffs preserve task constraints and evidence.

Cover the relevant normal and failure paths, including partial result and conflicting conclusion. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
