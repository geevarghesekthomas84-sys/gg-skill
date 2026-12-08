---
name: gg-safety-evaluations-build
description: Use when implementing a requested change to tests of harmful or out-of-scope model behavior.
---

# Build tests of harmful or out-of-scope model behavior

Trace the current path for tests of harmful or out-of-scope model behavior from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: evaluation records the actual refusal or safe completion.

Cover the relevant normal and failure paths, including adversarial prompt and benign neighbor. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
