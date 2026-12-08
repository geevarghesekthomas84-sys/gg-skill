---
name: gg-protocol-adapters-build
description: Use when implementing a requested change to translation between transport and domain models.
---

# Build translation between transport and domain models

Trace the current path for translation between transport and domain models from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: domain rules stay independent of protocol details.

Cover the relevant normal and failure paths, including HTTP and queue inputs. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
