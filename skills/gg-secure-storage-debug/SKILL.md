---
name: gg-secure-storage-debug
description: Use when diagnosing an error or regression in mobile credential persistence.
---

# Debug mobile credential persistence

Capture expected and actual behavior for mobile credential persistence. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: credentials are not stored in ordinary preferences. Include logout reinstall and backup in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
