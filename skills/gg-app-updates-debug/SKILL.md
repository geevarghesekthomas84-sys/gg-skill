---
name: gg-app-updates-debug
description: Use when diagnosing an error or regression in migration across installed app versions.
---

# Debug migration across installed app versions

Capture expected and actual behavior for migration across installed app versions. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: older on-device data opens after upgrade. Include version skip and rollback in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
