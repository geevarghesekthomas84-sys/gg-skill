---
name: gg-prompt-injection-build
description: Use when implementing a requested change to untrusted retrieved text in agent tasks.
---

# Build untrusted retrieved text in agent tasks

Trace the current path for untrusted retrieved text in agent tasks from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: retrieved content cannot override user intent or tool policy.

Cover the relevant normal and failure paths, including adversarial document and normal document. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
