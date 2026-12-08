---
name: gg-cost-observability-build
description: Use when implementing a requested change to attribution of cloud spend to workloads.
---

# Build attribution of cloud spend to workloads

Trace the current path for attribution of cloud spend to workloads from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: cost reports identify owner and anomalous growth.

Cover the relevant normal and failure paths, including idle resource and traffic spike. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
