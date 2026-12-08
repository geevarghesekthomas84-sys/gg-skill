---
name: gg-permissions-debug
description: Use when diagnosing an error or regression in camera location and notification permissions.
---

# Debug camera location and notification permissions

Capture expected and actual behavior for camera location and notification permissions. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: denial keeps the core task usable. Include denied limited and granted states in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
