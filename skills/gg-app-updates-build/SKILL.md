---
name: gg-app-updates-build
description: Use when implementing a requested change to migration across installed app versions.
---

# Build migration across installed app versions

Trace the current path for migration across installed app versions from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: older on-device data opens after upgrade.

Cover the relevant normal and failure paths, including version skip and rollback. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.
