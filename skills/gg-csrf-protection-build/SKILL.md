---
name: gg-csrf-protection-build
description: Use when implementing a requested change to browser state-changing requests.
---

# Build browser state-changing requests

Trace the current path for browser state-changing requests from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: cross-site requests cannot reuse ambient credentials.

Cover the relevant normal and failure paths, including missing and valid token. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
