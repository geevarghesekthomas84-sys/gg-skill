---
name: gg-session-fixation-build
description: Use when implementing a requested change to session ID rotation at authentication.
---

# Build session ID rotation at authentication

Trace the current path for session ID rotation at authentication from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: pre-login session IDs cannot become authenticated.

Cover the relevant normal and failure paths, including login from an existing session. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
