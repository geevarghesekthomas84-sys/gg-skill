---
name: gg-api-key-rotation-debug
description: Use when diagnosing an error or regression in service API credential rotation.
---

# Debug service API credential rotation

Capture expected and actual behavior for service API credential rotation. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: old and new keys overlap only for the planned window. Include rotation and revoked key in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
