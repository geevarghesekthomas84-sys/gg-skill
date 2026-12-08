---
name: gg-permission-design-debug
description: Use when diagnosing an error or regression in least-privilege service permissions.
---

# Debug least-privilege service permissions

Capture expected and actual behavior for least-privilege service permissions. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: a role can perform required tasks but not adjacent privileged tasks. Include allow and deny matrix in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
