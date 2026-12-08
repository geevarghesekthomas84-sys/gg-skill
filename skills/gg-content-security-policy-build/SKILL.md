---
name: gg-content-security-policy-build
description: Use when implementing a requested change to browser script policy.
---

# Build browser script policy

Trace the current path for browser script policy from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: untrusted markup cannot introduce executable script.

Cover the relevant normal and failure paths, including inline script and allowed assets. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
